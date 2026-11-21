import type { MetadataRoute } from "next";
import { routing, isGermanOnly, type Locale } from "@/i18n/routing";
import { absoluteUrl, type PageHref } from "@/lib/seo";
import { GUIDES } from "@/content/guides";
import { ERROR_PAGES } from "@/content/error-codes/pages";
import { TOOL_PAGES } from "@/content/tools";

type Entry = { href: PageHref; priority: number; modified?: string; deOnly?: boolean };

// Every indexable page (legal pages are noindex). Content registries feed this list, so a new
// guide / error page / tool page appears in the sitemap automatically.
const ENTRIES: Entry[] = [
  { href: "/", priority: 1 },
  { href: "/e-rechnung-viewer", priority: 0.9 },
  ...TOOL_PAGES.map((t) => ({
    href: t.route as PageHref,
    priority: 0.9,
    modified: t.updated,
    deOnly: true,
  })),
  { href: "/ratgeber", priority: 0.8, deOnly: true },
  ...GUIDES.map((g) => ({
    href: { pathname: "/ratgeber/[slug]", params: { slug: g.slug } } as PageHref,
    priority: 0.8,
    modified: g.updated,
    deOnly: true,
  })),
  { href: "/fehlercodes", priority: 0.8, deOnly: true },
  ...ERROR_PAGES.map((p) => ({
    href: { pathname: "/fehlercodes/[code]", params: { code: p.slug } } as PageHref,
    priority: 0.7,
    modified: p.updated,
    deOnly: true,
  })),
  { href: "/glossar", priority: 0.6, deOnly: true },
  { href: "/ueber-uns", priority: 0.4, deOnly: true },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.flatMap(({ href, priority, modified, deOnly }) => {
    const locales: readonly Locale[] =
      deOnly || isGermanOnly(typeof href === "string" ? href : href.pathname)
        ? ["de"]
        : routing.locales;
    return locales.map((locale) => ({
      url: absoluteUrl(locale, href),
      lastModified: modified ? new Date(modified) : new Date("2026-11-21"),
      changeFrequency: "weekly" as const,
      priority: locale === routing.defaultLocale ? priority : priority * 0.8,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, href)])),
      },
    }));
  });
}
