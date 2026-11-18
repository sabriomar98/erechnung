import { describe, expect, it } from "vitest";
import { localeRedirects, localeRewrites } from "./url-rules";

describe("locale URL rules", () => {
  it("rewrites public URLs to the [locale] file-system routes", () => {
    const { beforeFiles } = localeRewrites();
    expect(beforeFiles).toContainEqual({ source: "/", destination: "/de" });
    expect(beforeFiles).toContainEqual({
      source: "/e-rechnung-viewer",
      destination: "/de/e-rechnung-viewer",
    });
    expect(beforeFiles).toContainEqual({
      source: "/en/e-invoice-viewer",
      destination: "/en/e-rechnung-viewer",
    });
    // Identity mappings are not emitted.
    expect(beforeFiles.find((r) => r.source === "/en")).toBeUndefined();
  });

  it("redirects duplicates to the canonical URL", () => {
    const r = localeRedirects();
    expect(r).toContainEqual({ source: "/de", destination: "/", permanent: true });
    expect(r).toContainEqual({ source: "/de/:path*", destination: "/:path*", permanent: true });
    expect(r).toContainEqual({
      source: "/en/e-rechnung-viewer",
      destination: "/en/e-invoice-viewer",
      permanent: true,
    });
  });
});
