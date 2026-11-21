import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { isGermanOnly, routing, type Locale } from "@/i18n/routing";
import { ALLOW_INDEXING, SITE_NAME, SITE_URL } from "@/config/site";

/** Any typed href accepted by next-intl (static key or { pathname, params }). */
export type PageHref = Parameters<typeof getPathname>[0]["href"];

/** Clip at a word boundary, adding an ellipsis only when something was cut. */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1).replace(/\s+\S*$/, "");
  return `${cut}…`;
}

/** "<title> | Brand" only when the whole thing stays within 60 characters (SEO rule). */
export function fitTitle(title: string): string {
  const full = `${title} | ${SITE_NAME}`;
  return full.length <= 60 ? full : title;
}

export function absoluteUrl(locale: Locale, href: PageHref): string {
  const path = getPathname({ locale, href });
  return `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;
}

/** Per-page Open Graph image rendered by /og (title + optional kicker). */
export function ogImageUrl(title: string, kicker?: string): string {
  const q = new URLSearchParams({ title });
  if (kicker) q.set("kicker", kicker);
  return `${SITE_URL}/og?${q.toString()}`;
}

/**
 * Canonical + hreflang (x-default = German) + Open Graph/Twitter for a page.
 * German-only routes (DE_ONLY_PREFIXES) get no `en` alternate.
 */
export function pageMetadata(opts: {
  locale: Locale;
  href: PageHref;
  title: string;
  description: string;
  noindex?: boolean;
  /** Short label above the title on the OG image, e.g. "Ratgeber". */
  kicker?: string;
  article?: { published: string; modified: string };
}): Metadata {
  const { locale, href, title, description, noindex, kicker, article } = opts;
  const canonical = absoluteUrl(locale, href);
  const internal = typeof href === "string" ? href : href.pathname;
  const locales = isGermanOnly(internal) ? (["de"] as const) : routing.locales;
  const languages = Object.fromEntries(locales.map((l) => [l, absoluteUrl(l, href)]));
  const image = { url: ogImageUrl(title, kicker), width: 1200, height: 630, alt: title };
  return {
    title: { absolute: fitTitle(title) },
    description: clip(description, 155),
    alternates: {
      canonical,
      languages: { ...languages, "x-default": absoluteUrl(routing.defaultLocale, href) },
    },
    openGraph: {
      type: article ? "article" : "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: locale === "de" ? "de_DE" : "en_US",
      images: [image],
      ...(article && { publishedTime: article.published, modifiedTime: article.modified }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    // Page metadata replaces the layout's `robots`, so the go-live switch is applied here too.
    robots: noindex || !ALLOW_INDEXING ? { index: false, follow: true } : undefined,
  };
}
