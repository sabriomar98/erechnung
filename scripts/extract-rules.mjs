// Extracts every Schematron rule (id, severity, official message, test per syntax) from the
// pinned KoSIT XRechnung validator configuration. Output is committed data used by the
// error-code pages. Messages are copied verbatim — never written from memory.
//
// Usage: node scripts/extract-rules.mjs   (downloads into ./rules-src, gitignored)
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const RELEASE = "v2026-08-31";
const ZIP = `xrechnung-3.0.2-validator-configuration-2026-08-31.zip`;
const SHA256 = "2530cd107c414511c5d0462ec10f886910395abfca820db82e83d70bf01221a8";
const URL = `https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/download/${RELEASE}/${ZIP}`;

const src = path.resolve("rules-src");
const zipPath = path.join(src, "cfg.zip");
fs.mkdirSync(src, { recursive: true });
if (!fs.existsSync(zipPath)) {
  const res = await fetch(URL);
  if (!res.ok) throw new Error(`download failed: ${res.status}`);
  fs.writeFileSync(zipPath, Buffer.from(await res.arrayBuffer()));
}
const hash = crypto.createHash("sha256").update(fs.readFileSync(zipPath)).digest("hex");
if (hash !== SHA256) throw new Error(`checksum mismatch for ${ZIP}: ${hash}`);
execFileSync("unzip", ["-qo", zipPath, "-d", path.join(src, "cfg")]);

const files = [
  { set: "EN16931", syntax: "UBL", file: "resources/ubl/2.1/xsl/EN16931-UBL-validation.xsl" },
  { set: "EN16931", syntax: "CII", file: "resources/cii/16b/xsl/EN16931-CII-validation.xsl" },
  {
    set: "XRechnung",
    syntax: "UBL",
    file: "resources/xrechnung/3.0.2/xsl/XRechnung-UBL-validation.xsl",
  },
  {
    set: "XRechnung",
    syntax: "CII",
    file: "resources/xrechnung/3.0.2/xsl/XRechnung-CII-validation.xsl",
  },
];

const decode = (s) =>
  s
    // Runtime placeholders in a few messages (e.g. BR-DE-18) are not part of the rule text.
    .replace(/<xsl:value-of[^>]*\/>/g, "…")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** id → { id, set, flag, message, tests: { UBL?, CII? } } */
const rules = new Map();
const re =
  /<svrl:failed-assert\b[^>]*\bflag="([^"]+)"[^>]*\bid="([^"]+)"[^>]*>\s*<xsl:attribute name="test">([\s\S]*?)<\/xsl:attribute>\s*<svrl:text>([\s\S]*?)<\/svrl:text>/g;

for (const f of files) {
  const xsl = fs.readFileSync(path.join(src, "cfg", f.file), "utf8");
  for (const m of xsl.matchAll(re)) {
    const [, flag, id, test, text] = m;
    const message = decode(text).replace(/^\[[^\]]+\]\s*-?\s*/, "");
    const r = rules.get(id) ?? { id, set: f.set, flag, message, tests: {} };
    r.tests[f.syntax] ??= decode(test);
    // Keep the most severe flag seen across syntaxes.
    if (flag === "fatal") r.flag = "fatal";
    rules.set(id, r);
  }
}

const sorted = [...rules.values()].sort((a, b) =>
  a.id.localeCompare(b.id, "en", { numeric: true }),
);
const out = {
  source: `KoSIT validator-configuration-xrechnung ${RELEASE} (XRechnung 3.0.2, EN 16931 Schematron)`,
  sourceUrl: URL,
  licenses: "XRechnung rules: Apache-2.0 (KoSIT); EN 16931 rules: EUPL-1.2 (CEN/ConnectingEurope)",
  extracted: new Date().toISOString().slice(0, 10),
  count: sorted.length,
  rules: sorted,
};
const target = path.resolve("src/content/error-codes/rules.generated.json");
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify(out, null, 1) + "\n");
console.log(`${sorted.length} rules →`, path.relative(process.cwd(), target));
