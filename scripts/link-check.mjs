// Checks every link found on every page of a site (sitemap + /en pages + legal + 404 targets).
// Usage: node scripts/link-check.mjs [baseUrl]   — internal links must be < 400, external listed apart.
const base = (process.argv[2] ?? "https://erechnungslupe.de").replace(/\/$/, "");
const host = new URL(base).host;
const sm = await (await fetch(`${base}/sitemap.xml`)).text();
const pages = new Set([...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
for (const p of [
  "/en",
  "/en/e-invoice-viewer",
  "/impressum",
  "/datenschutz",
  "/nutzungsbedingungen",
  "/lizenzen",
  "/en/privacy",
  "/en/legal-notice",
  "/en/terms",
  "/en/licenses",
])
  pages.add(p);

const internal = new Map(); // url → pages that link to it
const external = new Map();
for (const path of pages) {
  const html = await (await fetch(base + path)).text();
  for (const m of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, "&");
    if (/^(mailto:|tel:|#|javascript:)/.test(raw)) continue;
    const u = new URL(raw, base + path);
    u.hash = "";
    const key = u.host === host ? u.pathname + u.search : u.href;
    const bucket = u.host === host ? internal : external;
    if (
      u.host === host &&
      /^\/(_next|samples\/)/.test(u.pathname) &&
      !/\.(pdf|xml)$/.test(u.pathname)
    )
      continue;
    if (!bucket.has(key)) bucket.set(key, new Set());
    bucket.get(key).add(path);
  }
}
const bad = [];
for (const [url, from] of internal) {
  const r = await fetch(base + url, { redirect: "manual" });
  const ok = r.status < 400;
  if (!ok || r.status >= 300)
    bad.push(
      `${ok ? "↪" : "✗"} ${r.status} ${url}  ← ${[...from].slice(0, 3).join(", ")}${r.status >= 300 ? " → " + r.headers.get("location") : ""}`,
    );
}
console.log(
  `INTERNAL: ${internal.size} unique links on ${pages.size} pages → ${bad.filter((b) => b.startsWith("✗")).length} broken, ${bad.filter((b) => b.startsWith("↪")).length} redirecting`,
);
bad.forEach((b) => console.log("  " + b));

const ext = [];
import { execFileSync } from "node:child_process";
for (const [url, from] of external) {
  let status;
  try {
    // curl is more tolerant than Node's fetch with some CDNs (HTTP/2, TLS fingerprints).
    status = Number(
      execFileSync(
        "curl",
        [
          "-s",
          "-o",
          "/dev/null",
          "-L",
          "-m",
          "20",
          "-A",
          "Mozilla/5.0 (link-check)",
          "-w",
          "%{http_code}",
          url,
        ],
        { encoding: "utf8" },
      ),
    );
  } catch {
    status = "ERR";
  }
  ext.push({ url, status, from: [...from].slice(0, 2).join(", ") });
}
const badExt = ext.filter((e) => typeof e.status !== "number" || e.status >= 400);
console.log(`\nEXTERNAL: ${ext.length} unique links → ${badExt.length} not OK`);
badExt.forEach((e) => console.log(`  ${e.status} ${e.url}  ← ${e.from}`));
process.exit(bad.some((b) => b.startsWith("✗")) ? 1 : 0);
