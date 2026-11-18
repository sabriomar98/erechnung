// Spike: XSD (xmllint-wasm) + Schematron (Saxon-JS SEF) validation, same engines as in the browser.
// Usage: node spikes/validate.mjs <kosit-config-dir> <sef-dir> <xml files...>
// Prints one JSON line per file: { file, syntax, xsdValid, errors: [ruleIds], warnings: [ruleIds] }
import fs from "node:fs";
import path from "node:path";
import SaxonJS from "saxon-js";
import { validateXML } from "xmllint-wasm";

const [cfgDir, sefDir, ...files] = process.argv.slice(2);
const res = path.join(cfgDir, "resources");

function listXsd(dir) {
  return fs
    .readdirSync(dir, { recursive: true })
    .filter((f) => f.endsWith(".xsd"))
    .map((f) => path.join(dir, f));
}

// xmllint-wasm resolves imports relative to the main schema file name, so we keep
// paths relative to the main schema's directory.
function schemaSet(mainRel) {
  const main = path.join(res, mainRel);
  const root = path.dirname(main);
  const base = path.dirname(root); // parent so ../common resolves
  const all = listXsd(base);
  const rel = (f) => path.relative(base, f);
  return {
    schema: [{ fileName: rel(main), contents: fs.readFileSync(main, "utf8") }],
    preload: all
      .filter((f) => f !== main)
      .map((f) => ({ fileName: rel(f), contents: fs.readFileSync(f, "utf8") })),
  };
}

const XSD = {
  "ubl-invoice": schemaSet("ubl/2.1/xsd/maindoc/UBL-Invoice-2.1.xsd"),
  "ubl-creditnote": schemaSet("ubl/2.1/xsd/maindoc/UBL-CreditNote-2.1.xsd"),
  cii: schemaSet(
    fs
      .readdirSync(path.join(res, "cii/16b/xsd"), { recursive: true })
      .map((f) => path.join("cii/16b/xsd", f))
      .find((f) => f.endsWith("CrossIndustryInvoice_100pD16B.xsd")),
  ),
};

const sef = (n) => JSON.parse(fs.readFileSync(path.join(sefDir, `${n}.sef.json`), "utf8"));
const SEF = {
  ubl: [sef("EN16931-UBL-validation"), sef("XRechnung-UBL-validation")],
  cii: [sef("EN16931-CII-validation"), sef("XRechnung-CII-validation")],
};

function detect(xml) {
  if (/<(\w+:)?CrossIndustryInvoice[\s>]/.test(xml)) return "cii";
  if (/<(\w+:)?CreditNote[\s>]/.test(xml)) return "ubl-creditnote";
  if (/<(\w+:)?Invoice[\s>]/.test(xml)) return "ubl-invoice";
  return null;
}

for (const file of files) {
  const xml = fs.readFileSync(file, "utf8");
  const syntax = detect(xml);
  const out = { file: path.basename(file), syntax, xsdValid: null, errors: [], warnings: [] };
  if (!syntax) {
    console.log(JSON.stringify(out));
    continue;
  }
  const t0 = performance.now();
  const x = await validateXML({ xml: [{ fileName: "in.xml", contents: xml }], ...XSD[syntax] });
  out.xsdValid = x.valid;
  if (!x.valid) out.xsdErrors = x.errors.slice(0, 3).map((e) => e.message ?? e.rawMessage);
  for (const s of SEF[syntax.startsWith("ubl") ? "ubl" : "cii"]) {
    const r = SaxonJS.transform(
      { stylesheetInternal: s, sourceText: xml, destination: "serialized" },
      "sync",
    );
    for (const m of r.principalResult.matchAll(
      /<svrl:failed-assert\b[^>]*?\bid="([^"]+)"[^>]*?\bflag="([^"]+)"|<svrl:failed-assert\b[^>]*?\bflag="([^"]+)"[^>]*?\bid="([^"]+)"/g,
    )) {
      const id = m[1] ?? m[4];
      const flag = m[2] ?? m[3];
      (flag === "warning" || flag === "information" ? out.warnings : out.errors).push(id);
    }
  }
  out.ms = Math.round(performance.now() - t0);
  console.log(JSON.stringify(out));
}
