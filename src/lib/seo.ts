import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing, type AppPathname, type Locale } from "@/i18n/routing";
import { ALLOW_INDEXING, SITE_NAME, SITE_URL } from "@/config/site";

export function absoluteUrl(locale: Locale, href: AppPathname): string {
  const path = getPathname({ locale, href });
  return `${SITE_URL}${path === "/" ? "" : path}` || SITE_URL;
}

/** Canonical + hreflang alternates (x-default = German) + Open Graph for a static route. */
export function pageMetadata(opts: {
  locale: Locale;
  href: AppPathname;
  title: string;
  description: string;
  noindex?: boolean;
}): Metadata {
  const { locale, href, title, description, noindex } = opts;
  const canonical = absoluteUrl(locale, href);
  const languages = Object.fromEntries(routing.locales.map((l) => [l, absoluteUrl(l, href)]));
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: { ...languages, "x-default": absoluteUrl(routing.defaultLocale, href) },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: locale === "de" ? "de_DE" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
    // Page metadata replaces the layout's `robots`, so the go-live switch is applied here too.
    robots: noindex || !ALLOW_INDEXING ? { index: false, follow: true } : undefined,
  };
}
