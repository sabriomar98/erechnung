// Full-page screenshots of every page at 390 px and 1440 px (design audit, before/after).
// Usage: node scripts/screenshots.mjs <out-dir> [baseURL]   (server must be running)
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const [outDir = "docs/screenshots/current", base = "http://localhost:3100"] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  { name: "home", url: "/" },
  { name: "home-en", url: "/en" },
  { name: "viewer", url: "/e-rechnung-viewer" },
  {
    name: "viewer-result",
    url: "/e-rechnung-viewer",
    act: async (p) => {
      await p.getByRole("button", { name: "Beispiel: XRechnung (CII)" }).click();
      await p.getByRole("status").filter({ hasText: "XRechnung" }).first().waitFor();
    },
  },
  { name: "impressum", url: "/impressum" },
  { name: "datenschutz", url: "/datenschutz" },
  { name: "404", url: "/diese-seite-gibt-es-nicht" },
];
const widths = [
  { tag: "390", viewport: { width: 390, height: 844 }, scheme: "light" },
  { tag: "1440", viewport: { width: 1440, height: 900 }, scheme: "light" },
  { tag: "1440-dark", viewport: { width: 1440, height: 900 }, scheme: "dark" },
];

// Scroll through the page so one-time scroll reveals have fired before the full-page shot.
async function settle(p) {
  const h = await p.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < h; y += 500) {
    await p.evaluate((v) => window.scrollTo(0, v), y);
    await p.waitForTimeout(80);
  }
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(1200);
}

const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: w.viewport, colorScheme: w.scheme });
  for (const pg of pages) {
    const p = await ctx.newPage();
    await p.goto(base + pg.url, { waitUntil: "networkidle" });
    if (pg.act) await pg.act(p);
    await settle(p);
    await p.screenshot({ path: path.join(outDir, `${pg.name}-${w.tag}.png`), fullPage: true });
    await p.close();
  }
  await ctx.close();
}
await browser.close();
console.log("screenshots in", outDir);
