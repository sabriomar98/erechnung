// XRechnung validator worker (classic worker, served from /validator/). Files never leave the browser.
//   op "prepare":    well-formedness (xmldom) + profile selection like KoSIT scenarios.xml
//   op "schematron": official Schematron (XSL compiled to SEF) run by Saxon-JS
// The XSD step (xmllint-wasm) is driven from the page, because it needs its own worker and nested
// workers are not available everywhere. Like KoSIT, Schematron only runs when the XSD check passed.
importScripts("./poly.js", "./SaxonJS2.rt.js");

let config;
const sefCache = new Map();

const loadConfig = async () =>
  (config ??= await fetch("./scenarios.json").then((r) => {
    if (!r.ok) throw new Error("scenarios.json: " + r.status);
    return r.json();
  }));

const loadSef = (name) => {
  if (!sefCache.has(name)) {
    sefCache.set(
      name,
      fetch("./" + name).then((r) => {
        if (!r.ok) throw new Error(name + ": " + r.status);
        return r.json();
      }),
    );
  }
  return sefCache.get(name);
};

const decode = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

const attr = (tag, name) => {
  const m = new RegExp(`\\b${name}="([^"]*)"`).exec(tag);
  return m ? decode(m[1]) : "";
};

function detect(xml) {
  const head = xml
    .replace(/^﻿/, "")
    .replace(/<\?[\s\S]*?\?>/g, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  const root = /<(?:[\w.-]+:)?(\w+)[\s>/]/.exec(head)?.[1];
  const kind =
    root === "Invoice"
      ? "ubl-invoice"
      : root === "CreditNote"
        ? "ubl-creditnote"
        : root === "CrossIndustryInvoice"
          ? "cii"
          : null;
  let customizationId = null;
  if (kind === "cii") {
    customizationId =
      /GuidelineSpecifiedDocumentContextParameter[^>]*>\s*<(?:[\w.-]+:)?ID[^>]*>\s*([^<]*?)\s*</.exec(
        xml,
      )?.[1] ?? null;
  } else if (kind) {
    customizationId = /<(?:[\w.-]+:)?CustomizationID[^>]*>\s*([^<]*?)\s*</.exec(xml)?.[1] ?? null;
  }
  return { root, kind, customizationId };
}

function wellFormed(xml) {
  const errors = [];
  const handler = (level, msg) => errors.push(String(msg).split("\n")[0]);
  const p = new DOMParser({ onError: handler });
  try {
    p.parseFromString(xml, "text/xml");
  } catch (e) {
    errors.push(String(e));
  }
  return [...new Set(errors)];
}

const LEVEL = { fatal: "error", error: "error", warning: "warning", information: "information" };

function baseReport(cfg) {
  return {
    source: cfg.source,
    scenario: null,
    kind: null,
    customizationId: null,
    wellFormed: true,
    xsd: { valid: null, errors: [] },
    findings: [],
    status: "ok",
    ms: 0,
  };
}

async function prepare(xml) {
  const t0 = performance.now();
  const cfg = await loadConfig();
  const report = baseReport(cfg);
  const done = (status) => {
    report.status = status;
    report.ms = Math.round(performance.now() - t0);
    return { report };
  };

  const wf = wellFormed(xml);
  if (wf.length) {
    report.wellFormed = false;
    report.xsd.errors = wf.slice(0, 5).map((message) => ({ message, line: null }));
    return done("not-xml");
  }
  const d = detect(xml);
  report.kind = d.kind;
  report.customizationId = d.customizationId;
  if (!d.kind) {
    report.root = d.root;
    return done("unsupported-root");
  }
  const scenario = cfg.scenarios.find(
    (s) => s.kind === d.kind && s.customizationId === d.customizationId,
  );
  if (!scenario) return done("unknown-profile");
  report.scenario = scenario.name;
  report.ms = Math.round(performance.now() - t0);
  return { report, scenario: scenario.name, xsd: cfg.xsd[d.kind] };
}

async function schematron(xml, scenarioName) {
  const t0 = performance.now();
  const cfg = await loadConfig();
  const scenario = cfg.scenarios.find((s) => s.name === scenarioName);
  if (!scenario) throw new Error("Unbekanntes Szenario: " + scenarioName);
  const findings = [];
  for (const name of scenario.sefs) {
    const sef = await loadSef(name);
    const res = SaxonJS.transform(
      { stylesheetInternal: sef, sourceText: xml, destination: "serialized" },
      "sync",
    );
    const set = name.startsWith("XRechnung") ? "XRechnung" : "EN16931";
    const re = /<svrl:failed-assert\b([^>]*)>([\s\S]*?)<\/svrl:failed-assert>/g;
    for (const m of res.principalResult.matchAll(re)) {
      const id = attr(m[1], "id");
      const text = /<svrl:text[^>]*>([\s\S]*?)<\/svrl:text>/.exec(m[2])?.[1] ?? "";
      const flag = attr(m[1], "flag") || "fatal";
      findings.push({
        id,
        set,
        level: scenario.levels[id] ?? LEVEL[flag] ?? "error",
        message: decode(text.replace(/<[^>]+>/g, " ")),
        location: attr(m[1], "location"),
      });
    }
  }
  return { findings, ms: Math.round(performance.now() - t0) };
}

self.onmessage = async ({ data: { id, op, xml, scenario } }) => {
  try {
    const result = op === "prepare" ? await prepare(xml) : await schematron(xml, scenario);
    self.postMessage({ id, result });
  } catch (e) {
    self.postMessage({ id, error: String(e && e.message ? e.message : e) });
  }
};
