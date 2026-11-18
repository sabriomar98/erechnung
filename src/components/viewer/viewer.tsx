"use client";

import { track } from "@vercel/analytics";
import {
  AlertTriangle,
  Check,
  FileDown,
  FileUp,
  Link2,
  Loader2,
  Printer,
  RotateCcw,
} from "lucide-react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { useCallback, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { MAX_FILE_BYTES } from "@/lib/einvoice/read";
import type { Invoice, ReadErrorCode } from "@/lib/einvoice/types";
import { InvoiceView } from "./invoice-view";
import { useViewerWorker } from "./use-viewer-worker";

type State =
  | { status: "idle" }
  | { status: "reading" }
  | { status: "error"; error: ReadErrorCode; detail?: string }
  | { status: "done"; invoice: Invoice; container: "xml" | "pdf"; fileName: string };

const SAMPLES = [
  { key: "sampleXrechnung", file: "beispiel-xrechnung-cii.xml" },
  { key: "sampleUbl", file: "beispiel-xrechnung-ubl.xml" },
  { key: "sampleZugferd", file: "beispiel-zugferd.pdf" },
] as const;

export function Viewer() {
  const t = useTranslations("viewer");
  const locale = useLocale() as "de" | "en";
  const messages = useMessages() as unknown as {
    viewer: { invoice: Record<string, string>; vatCategories: Record<string, string> };
  };
  const { read, render } = useViewerWorker();
  const [state, setState] = useState<State>({ status: "idle" });
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const [exporting, setExporting] = useState(false);
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const open = useCallback(
    async (buffer: ArrayBuffer, fileName: string, source: "drop" | "picker" | "sample") => {
      track("file_dropped", { source });
      if (buffer.byteLength > MAX_FILE_BYTES) {
        setState({ status: "error", error: "tooLarge" });
        return;
      }
      setState({ status: "reading" });
      try {
        const r = await read(buffer);
        if (r.ok) {
          setState({ status: "done", invoice: r.invoice, container: r.container, fileName });
          track("view_success", { syntax: r.invoice.syntax, profile: r.invoice.profile.label });
        } else {
          setState({ status: "error", error: r.error, detail: r.detail });
          track("view_error", { error: r.error });
        }
      } catch (e) {
        setState({ status: "error", error: "unknown", detail: String(e) });
      }
      // Move focus to the result so keyboard and screen-reader users land on it.
      requestAnimationFrame(() => resultRef.current?.focus());
    },
    [read],
  );

  const onFiles = (files: FileList | null, source: "drop" | "picker") => {
    const f = files?.[0];
    if (f) void f.arrayBuffer().then((b) => open(b, f.name, source));
  };

  const loadSample = async (file: string) => {
    const res = await fetch(`/samples/${file}`);
    void open(await res.arrayBuffer(), file, "sample");
  };

  const reset = () => {
    setState({ status: "idle" });
    if (inputRef.current) inputRef.current.value = "";
  };

  const exportPdf = async () => {
    if (state.status !== "done") return;
    setExporting(true);
    try {
      const inv = state.invoice;
      const pdf = await render(inv, {
        locale,
        labels: messages.viewer.invoice,
        vatCategories: messages.viewer.vatCategories,
        footer: `${t("result.pdfFooter")} (${inv.profile.label})`,
      });
      const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(inv.number ?? "rechnung").replace(/[^\w.-]+/g, "_")}-lesbar.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      track("pdf_exported");
    } finally {
      setExporting(false);
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + window.location.pathname);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  if (state.status === "done") {
    const { invoice, container } = state;
    return (
      <div ref={resultRef} tabIndex={-1} className="outline-none">
        <div className="no-print bg-card mb-4 flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm" role="status">
            <Check className="text-success mr-1.5 inline size-4" aria-hidden="true" />
            {t("result.detected")}:{" "}
            <strong>
              {invoice.profile.label} · {invoice.syntax}
              {container === "pdf" ? " (PDF)" : " (XML)"}
            </strong>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="lg" onClick={reset}>
              <RotateCcw aria-hidden="true" /> {t("result.openOther")}
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.print()}>
              <Printer aria-hidden="true" /> {t("result.print")}
            </Button>
            <Button size="lg" onClick={exportPdf} disabled={exporting}>
              {exporting ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <FileDown aria-hidden="true" />
              )}
              {t("result.pdf")}
            </Button>
            <Button variant="ghost" size="lg" onClick={copyLink}>
              {copied ? <Check aria-hidden="true" /> : <Link2 aria-hidden="true" />}
              {copied ? t("result.copied") : t("result.copyLink")}
            </Button>
          </div>
        </div>
        {!invoice.profile.isEInvoice && invoice.profile.zugferdProfile && (
          <p className="no-print border-warning/40 bg-warning/10 mb-4 flex gap-2 rounded-lg border p-3 text-sm">
            <AlertTriangle className="text-warning size-4 shrink-0" aria-hidden="true" />
            {t("result.notEInvoiceProfile", { profile: invoice.profile.zugferdProfile })}
          </p>
        )}
        <InvoiceView invoice={invoice} />
        <p className="no-print text-muted-foreground mt-4 text-sm">{t("result.validateHint")}</p>
      </div>
    );
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          onFiles(e.dataTransfer.files, "drop");
        }}
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors ${
          dragging ? "border-primary bg-accent" : "border-input bg-card"
        }`}
      >
        {state.status === "reading" ? (
          <p role="status" className="flex items-center gap-2 font-medium">
            <Loader2 className="size-5 animate-spin" aria-hidden="true" /> {t("drop.reading")}
          </p>
        ) : (
          <>
            <FileUp className="text-primary size-10" aria-hidden="true" />
            <p className="mt-3 text-lg font-semibold">{t("drop.title")}</p>
            <p className="text-muted-foreground text-sm">{t("drop.or")}</p>
            <label
              htmlFor={inputId}
              className="bg-primary text-primary-foreground hover:bg-primary/90 has-[:focus-visible]:outline-ring mt-2 inline-flex h-11 cursor-pointer items-center rounded-lg px-5 font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
            >
              {t("drop.choose")}
              <input
                ref={inputRef}
                id={inputId}
                type="file"
                accept=".xml,.pdf,application/xml,text/xml,application/pdf"
                className="sr-only"
                onChange={(e) => onFiles(e.target.files, "picker")}
              />
            </label>
            <p className="text-muted-foreground mt-3 text-xs">{t("drop.hint")}</p>
          </>
        )}
      </div>

      <div ref={resultRef} tabIndex={-1} className="outline-none">
        {state.status === "error" && (
          <div
            role="alert"
            className="border-destructive/40 bg-destructive/5 mt-4 rounded-xl border p-4"
          >
            <p className="text-destructive flex gap-2 font-medium">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {t(`errors.${state.error}`)}
            </p>
            {state.detail && (
              <details className="text-muted-foreground mt-2 text-sm">
                <summary className="cursor-pointer">{t("errors.details")}</summary>
                <code className="mt-1 block break-all">{state.detail}</code>
              </details>
            )}
          </div>
        )}
      </div>

      <div className="bg-muted mt-6 rounded-xl p-4 text-sm">
        <p className="font-medium">{t("drop.sampleTitle")}</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <Button key={s.file} variant="outline" onClick={() => loadSample(s.file)}>
              {t(`drop.${s.key}`)}
            </Button>
          ))}
        </div>
        <p className="mt-3">
          {t("drop.download")}:{" "}
          {SAMPLES.map((s, i) => (
            <span key={s.file}>
              {i > 0 && " · "}
              <a href={`/samples/${s.file}`} download className="underline">
                {s.file}
              </a>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
