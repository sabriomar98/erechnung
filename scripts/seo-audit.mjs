// Crawls every URL of the sitemap and checks on-page SEO. Usage:
//   node scripts/seo-audit.mjs [baseUrl]      (default http://localhost:3100; server must run)
const base = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const sm = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
const strip = (h) =>
  h
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
const KNOWN = new Set([
  "Article",
  "FAQPage",
  "BreadcrumbList",
  "WebApplication",
  "WebSite",
  "Organization",
  "CollectionPage",
  "DefinedTermSet",
]);
let problems = 0,
  totalWords = 0;
const rows = [];

for (const path of urls) {
  const res = await fetch(base + path);
  const html = await res.text();
  const p = [];
  if (res.status !== 200) p.push(`status ${res.status}`);
  const dec = (t) =>
    t
      .replace(/&amp;/g, "&")
      .replace(/&#x27;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
  const title = dec(/<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "");
  const desc = dec(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? "");
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
  const robots = /<meta name="robots" content="([^"]+)"/.exec(html)?.[1];
  const hreflangs = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)"/g)].map(
    (m) => m[1],
  );
  const main = /<main[\s\S]*<\/main>/.exec(html)?.[0] ?? "";
  const words = strip(main).split(" ").filter(Boolean).length;
  totalWords += words;
  if (!title || title.length > 60) p.push(`title ${title.length} chars`);
  if (!desc || desc.length > 155) p.push(`description ${desc.length} chars`);
  if (h1s !== 1) p.push(`${h1s} h1`);
  if (/\/fehlercodes\/[^/]+$/.test(path) && words < 400)
    p.push(`error page ${words} words (< 400)`);
  if (/\/ratgeber\/[^/]+$/.test(path) && words < 700) p.push(`guide ${words} words (< 700)`);
  if (!canonical) p.push("no canonical");
  if (!hreflangs.includes("x-default")) p.push("no x-default");
  if (robots && /noindex/.test(robots)) p.push(`robots: ${robots} (expected until ALLOW_INDEXING)`);
  const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const types = [];
  for (const m of ld) {
    try {
      for (const o of [JSON.parse(m[1])].flat()) {
        types.push(o["@type"]);
        if (!KNOWN.has(o["@type"])) p.push(`unknown @type ${o["@type"]}`);
        if (o["@type"] === "Article" && !o.dateModified) p.push("Article without dateModified");
        if (o["@type"] === "FAQPage" && !(o.mainEntity?.length >= 4))
          p.push("FAQPage < 4 questions");
        if (
          o["@type"] === "BreadcrumbList" &&
          !o.itemListElement?.every((x, i) => x.position === i + 1 && x.name && x.item)
        )
          p.push("BreadcrumbList malformed");
      }
    } catch (e) {
      p.push(`invalid JSON-LD: ${e.message}`);
    }
  }
  if (
    /\/(ratgeber|fehlercodes|glossar|xrechnung-oeffnen|zugferd-oeffnen|xrechnung-in-pdf-umwandeln|ueber-uns)/.test(
      path,
    ) &&
    !types.includes("BreadcrumbList")
  )
    p.push("no BreadcrumbList");
  const imgNoAlt = (html.match(/<img(?![^>]*\balt=)[^>]*>/g) ?? []).length;
  if (imgNoAlt) p.push(`${imgNoAlt} <img> without alt`);
  problems += p.filter((x) => !x.startsWith("robots:")).length;
  rows.push({ path, words, types: [...new Set(types)].join(","), p });
}
for (const r of rows)
  console.log(
    `${r.p.filter((x) => !x.startsWith("robots:")).length ? "✗" : "✓"} ${r.path.padEnd(48)} ${String(r.words).padStart(5)}w  ${r.types}${r.p.length ? "  ⚠ " + r.p.join("; ") : ""}`,
  );
console.log(`\n${urls.length} URLs, ${totalWords} words, ${problems} problem(s)`);
process.exit(problems ? 1 : 0);
