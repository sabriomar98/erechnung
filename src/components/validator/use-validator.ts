"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Finding, ValidationReport } from "@/lib/validator/types";

type Pending = { resolve: (r: unknown) => void; reject: (e: Error) => void };
type XsdManifest = { base: string; main: string; preload: string[] };
type Prepared = { report: ValidationReport; scenario?: string; xsd?: XsdManifest };
type XmllintModule = {
  validateXML: (o: {
    xml: { fileName: string; contents: string }[];
    schema: { fileName: string; contents: string }[];
    preload: { fileName: string; contents: string }[];
  }) => Promise<{
    valid: boolean;
    errors: { message?: string; rawMessage?: string; loc?: { lineNumber?: number } }[];
  }>;
};

const BASE = "/validator";
const xsdText = new Map<string, Promise<string>>();
const fetchText = (url: string) => {
  let p = xsdText.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`${url}: ${r.status}`);
      return r.text();
    });
    xsdText.set(url, p);
  }
  return p;
};

let xmllint: Promise<XmllintModule> | undefined;
const loadXmllint = () =>
  (xmllint ??= import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ `${BASE}/xmllint/index-browser.mjs`
  ) as Promise<XmllintModule>);

/**
 * Validation pipeline. Saxon-JS (profile selection + Schematron) lives in a classic worker
 * (/validator/worker.js, loaded lazily); the XSD step uses xmllint-wasm, which brings its own
 * worker, so it is driven from the page rather than nested inside ours.
 */
export function useValidator() {
  const worker = useRef<Worker | null>(null);
  const pending = useRef(new Map<number, Pending>());
  const nextId = useRef(1);

  useEffect(() => () => worker.current?.terminate(), []);

  const call = useCallback(<T>(msg: object) => {
    if (!worker.current) {
      const w = new Worker(`${BASE}/worker.js`);
      w.onmessage = ({ data }: MessageEvent<{ id: number; result?: unknown; error?: string }>) => {
        const p = pending.current.get(data.id);
        if (!p) return;
        pending.current.delete(data.id);
        if (data.error) p.reject(new Error(data.error));
        else p.resolve(data.result);
      };
      w.onerror = (e) => {
        for (const p of pending.current.values()) p.reject(new Error(e.message || "Worker-Fehler"));
        pending.current.clear();
        worker.current = null;
      };
      worker.current = w;
    }
    return new Promise<T>((resolve, reject) => {
      const id = nextId.current++;
      pending.current.set(id, { resolve: resolve as (r: unknown) => void, reject });
      worker.current!.postMessage({ ...msg, id });
    });
  }, []);

  return useCallback(
    async (xml: string): Promise<ValidationReport> => {
      const t0 = performance.now();
      const prep = await call<Prepared>({ op: "prepare", xml });
      const report = prep.report;
      if (!prep.scenario || !prep.xsd) return report;

      const m = prep.xsd;
      const [lint, main, ...rest] = await Promise.all([
        loadXmllint(),
        fetchText(`${BASE}/${m.base}/${m.main}`),
        ...m.preload.map((f) => fetchText(`${BASE}/${m.base}/${f}`)),
      ]);
      const xsd = await lint.validateXML({
        xml: [{ fileName: "invoice.xml", contents: xml }],
        schema: [{ fileName: m.main, contents: main }],
        preload: m.preload.map((f, i) => ({ fileName: f, contents: rest[i] })),
      });
      report.xsd.valid = xsd.valid;
      if (!xsd.valid) {
        report.xsd.errors = xsd.errors.slice(0, 50).map((e) => ({
          message: String(e.message ?? e.rawMessage ?? "").replace(/^invoice\.xml:\d+:\s*/, ""),
          line: e.loc?.lineNumber ?? null,
        }));
        report.status = "xsd-invalid";
      } else {
        const res = await call<{ findings: Finding[] }>({
          op: "schematron",
          xml,
          scenario: prep.scenario,
        });
        report.findings = res.findings;
        report.status = res.findings.some((f) => f.level === "error") ? "invalid" : "valid";
      }
      report.ms = Math.round(performance.now() - t0);
      return report;
    },
    [call],
  );
}
