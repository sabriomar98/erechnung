import { describe, expect, it } from "vitest";
import { ERROR_PAGES } from "./error-codes/pages";
import { GUIDES } from "./guides";
import { ERROR_SLUGS, GUIDE_SLUGS } from "./slugs";
import { allRules } from "./error-codes/types";

describe("content registries", () => {
  it("slugs.ts matches the guide registry", () => {
    expect([...GUIDE_SLUGS].sort()).toEqual(GUIDES.map((g) => g.slug).sort());
  });
  it("slugs.ts matches the error page registry", () => {
    expect([...ERROR_SLUGS].sort()).toEqual(ERROR_PAGES.map((p) => p.slug).sort());
  });
  it("every error page code exists in the official rules", () => {
    const ids = new Set(allRules().map((r) => r.id));
    for (const p of ERROR_PAGES) for (const c of p.codes) expect(ids.has(c), c).toBe(true);
  });
  it("each code is explained on exactly one page (no cannibalisation)", () => {
    const seen = new Map<string, string>();
    for (const p of ERROR_PAGES)
      for (const c of p.codes) {
        expect(seen.has(c), `${c} on ${seen.get(c)} and ${p.slug}`).toBe(false);
        seen.set(c, p.slug);
      }
  });
  it("titles and descriptions respect length limits", () => {
    for (const g of GUIDES) {
      expect(g.title.length, g.slug).toBeLessThanOrEqual(65);
      expect(g.description.length, g.slug).toBeLessThanOrEqual(165);
      expect(g.faq.length, g.slug).toBeGreaterThanOrEqual(5);
    }
  });
  it("internal 'related' links of error pages resolve", () => {
    const slugs = new Set(ERROR_PAGES.map((p) => p.slug));
    for (const p of ERROR_PAGES)
      for (const r of p.related) expect(slugs.has(r), `${p.slug} → ${r}`).toBe(true);
  });
});
