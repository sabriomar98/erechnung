// Builds the static assets of the in-browser XRechnung validator into public/validator/.
//   - official KoSIT Schematron XSLs -> Saxon-JS SEF (xslt3), unchanged rules
//   - scenarios.xml -> scenarios.json (profile selection + customLevel overrides; never hand-written)
//   - XSD trees (UBL 2.1 Invoice/CreditNote, CII D16B) and the xmllint-wasm runtime
//   - Saxon-JS 2.7 browser runtime (unmodified, Saxonica Public License 1.0) + DOM polyfill
// Output is committed so deployments need no network access.
//
// Usage: node scripts/build-validator.mjs   (downloads into ./rules-src, gitignored)
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { build } from "esbuild";
import { DOMParser } from "@xmldom/xmldom";

const require = createRequire(import.meta.url);
const src = path.resolve("rules-src");
const out = path.resolve("public/validator");

const CFG = {
  file: "cfg.zip",
  url: "https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/download/v2026-08-31/xrechnung-3.0.2-validator-configuration-2026-08-31.zip",
  sha256: "2530cd107c414511c5d0462ec10f886910395abfca820db82e83d70bf01221a8",
};
const SAXON = {
  file: "saxonjs.zip",
  url: "https://downloads.saxonica.com/SaxonJS/2/SaxonJS-2.7.zip",
  sha256: "13cbd2e6eb0a80dcf64067e88cb5eab54a52c3a29e01fe0b156346895585845d",
};

async function fetchVerified({ file, url, sha256 }, dir) {
  const zip = path.join(src, file);
  if (!fs.existsSync(zip)) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`download failed (${res.status}): ${url}`);
    fs.writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
  }
  const hash = crypto.createHash("sha256").update(fs.readFileSync(zip)).digest("hex");
  if (hash !== sha256) throw new Error(`checksum mismatch for ${file}: ${hash}`);
  const target = path.join(src, dir);
  if (!fs.existsSync(target)) execFileSync("unzip", ["-qo", zip, "-d", target]);
  return target;
}

fs.mkdirSync(src, { recursive: true });
const cfg = await fetchVerified(CFG, "cfg");
const saxon = await fetchVerified(SAXON, "saxon");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "xsd"), { recursive: true });

// 1) Saxon-JS runtime (unmodified) + licence text + DOM polyfill for Web Workers.
const saxonRt = path.join(saxon, "saxon-js", "SaxonJS2.rt.js");
fs.copyFileSync(saxonRt, path.join(out, "SaxonJS2.rt.js"));
fs.copyFileSync(path.join(saxon, "saxon-js", "LICENSE.txt"), path.join(out, "SAXONJS-LICENSE.txt"));
await build({
  entryPoints: ["scripts/validator/poly-entry.js"],
  bundle: true,
  format: "iife",
  minify: true,
  outfile: path.join(out, "poly.js"),
  logLevel: "warning",
});

fs.copyFileSync("scripts/validator/worker.js", path.join(out, "worker.js"));

// 2) xmllint-wasm browser runtime (index + inner worker + wasm must sit side by side).
const xl = path.dirname(require.resolve("xmllint-wasm/package.json"));
fs.mkdirSync(path.join(out, "xmllint"), { recursive: true });
for (const f of ["index-browser.mjs", "xmllint-browser.mjs", "xmllint.wasm", "COPYING"]) {
  fs.copyFileSync(path.join(xl, f), path.join(out, "xmllint", f));
}

// 3) Schematron XSL -> SEF (rules stay byte-identical to the official ones).
const xslt3 = path.join(path.dirname(require.resolve("xslt3/package.json")), "xslt3.js");
const XSLS = [
  "resources/ubl/2.1/xsl/EN16931-UBL-validation.xsl",
  "resources/cii/16b/xsl/EN16931-CII-validation.xsl",
  "resources/xrechnung/3.0.2/xsl/XRechnung-UBL-validation.xsl",
  "resources/xrechnung/3.0.2/xsl/XRechnung-CII-validation.xsl",
];
for (const rel of XSLS) {
  const name = path.basename(rel, ".xsl");
  execFileSync(
    process.execPath,
    [
      xslt3,
      `-xsl:${path.join(cfg, rel)}`,
      `-export:${path.join(out, name + ".sef.json")}`,
      "-nogo",
      "-relocate:on",
    ],
    { stdio: "inherit" },
  );
}

// 4) XSD trees. Layout mirrors the config so relative imports (../common) resolve.
const XSD = {
  "ubl-invoice": {
    base: "resources/ubl/2.1/xsd",
    main: "maindoc/UBL-Invoice-2.1.xsd",
    dirs: ["common"],
  },
  "ubl-creditnote": {
    base: "resources/ubl/2.1/xsd",
    main: "maindoc/UBL-CreditNote-2.1.xsd",
    dirs: ["common"],
  },
  cii: { base: "resources/cii/16b", main: "xsd/CrossIndustryInvoice_100pD16B.xsd", dirs: ["xsd"] },
};
const xsdManifest = {};
const copied = new Set();
for (const [kind, d] of Object.entries(XSD)) {
  const files = [];
  for (const dir of d.dirs) {
    for (const f of fs.readdirSync(path.join(cfg, d.base, dir)).filter((x) => x.endsWith(".xsd"))) {
      files.push(`${dir}/${f}`);
    }
  }
  const mainFile = path.join(cfg, d.base, d.main);
  const all = new Set([...files, d.main]);
  for (const rel of all) {
    const dest = path.join(out, "xsd", d.base.replace(/^resources\//, ""), rel);
    if (!copied.has(dest)) {
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.copyFileSync(path.join(cfg, d.base, rel), dest);
      copied.add(dest);
    }
  }
  if (!fs.existsSync(mainFile)) throw new Error(`missing ${mainFile}`);
  xsdManifest[kind] = {
    base: `xsd/${d.base.replace(/^resources\//, "")}`,
    main: d.main,
    preload: [...all].filter((x) => x !== d.main),
  };
}

// 5) scenarios.xml -> scenarios.json
const doc = new DOMParser().parseFromString(
  fs.readFileSync(path.join(cfg, "scenarios.xml"), "utf8"),
  "text/xml",
);
const text = (el) => (el?.textContent ?? "").replace(/\s+/g, " ").trim();
const scenarios = [];
for (const sc of Array.from(doc.getElementsByTagName("scenario"))) {
  const direct = (tag) =>
    Array.from(sc.childNodes).filter((n) => n.nodeType === 1 && n.nodeName === tag);
  const match = text(direct("match")[0]);
  const customizationId = /'([^']+)'/.exec(match)?.[1];
  const kind = /invoice:Invoice/.test(match)
    ? "ubl-invoice"
    : /creditnote:CreditNote/.test(match)
      ? "ubl-creditnote"
      : /rsm:CrossIndustryInvoice/.test(match)
        ? "cii"
        : null;
  if (!customizationId || !kind) throw new Error(`cannot derive match from: ${match}`);
  // Only the Schematron resources: the report XSLs (createReport) are not validation rules.
  const locs = Array.from(sc.getElementsByTagName("validateWithSchematron")).flatMap((v) =>
    Array.from(v.getElementsByTagName("location")).map((l) => text(l)),
  );
  const sefs = locs
    .filter((l) => l.endsWith(".xsl"))
    .map((l) => path.basename(l, ".xsl") + ".sef.json");
  const levels = {};
  for (const cl of Array.from(sc.getElementsByTagName("customLevel"))) {
    levels[text(cl)] = cl.getAttribute("level");
  }
  scenarios.push({ name: text(direct("name")[0]), kind, customizationId, sefs, levels });
}
fs.writeFileSync(
  path.join(out, "scenarios.json"),
  JSON.stringify(
    {
      source: "KoSIT validator-configuration-xrechnung v2026-08-31 (XRechnung 3.0.2)",
      xsd: xsdManifest,
      scenarios,
    },
    null,
    1,
  ),
);

let total = 0;
for (const f of fs.readdirSync(out, { recursive: true })) {
  const p = path.join(out, f);
  if (fs.statSync(p).isFile()) total += fs.statSync(p).size;
}
console.log(
  `validator assets: ${scenarios.length} scenarios, ${(total / 1024).toFixed(0)} KiB raw`,
);
