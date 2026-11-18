import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

// Guards WCAG 2.2 AA (4.5:1 for text) on the design tokens of both themes.
const css = fs.readFileSync(path.resolve(__dirname, "../app/globals.css"), "utf8");

function block(selector: string): Record<string, string> {
  const start = css.indexOf("{", css.indexOf(selector));
  const body = css.slice(start, css.indexOf("\n}", start));
  return Object.fromEntries(
    [...body.matchAll(/--([\w-]+):\s*(oklch\([^)]*\))/g)].map((m) => [m[1], m[2]]),
  );
}

function luminance(oklch: string): number {
  const [L, C, H] = oklch
    .replace(/oklch\(|\)/g, "")
    .trim()
    .split(/\s+/)
    .map(Number);
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const clamp = (v: number) => Math.min(1, Math.max(0, v));
  const r = clamp(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s);
  const g = clamp(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s);
  const bl = clamp(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s);
  return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
}

const contrast = (x: string, y: string) => {
  const [a, b] = [luminance(x), luminance(y)].sort((p, q) => q - p);
  return (a + 0.05) / (b + 0.05);
};

const light = block(":root");
const dark = { ...light, ...block('\n[data-theme="dark"] {') };

const TEXT_PAIRS: [string, string][] = [
  ["foreground", "background"],
  ["foreground", "card"],
  ["muted-foreground", "background"],
  ["muted-foreground", "card"],
  ["muted-foreground", "muted"],
  ["primary-foreground", "primary"],
  ["primary", "background"],
  ["primary", "card"],
  ["brass", "background"],
  ["brass", "card"],
  ["success", "background"],
  ["success", "card"],
  ["warning", "background"],
  ["destructive", "background"],
  ["destructive", "card"],
];

describe.each([
  ["light", light],
  ["dark", dark],
])("%s theme contrast (AA 4.5:1)", (_, t) => {
  it.each(TEXT_PAIRS)("%s on %s", (fg, bg) => {
    expect(t[fg], fg).toBeDefined();
    expect(t[bg], bg).toBeDefined();
    expect(contrast(t[fg], t[bg])).toBeGreaterThanOrEqual(4.5);
  });
});

it("reads distinct token sets for light and dark", () => {
  expect(dark.background).not.toBe(light.background);
  expect(dark.foreground).not.toBe(light.foreground);
});
