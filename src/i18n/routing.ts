import { defineRouting } from "next-intl/routing";

// German is the primary market: served without prefix. English lives under /en with English slugs.
// No locale detection / cookie: crawlers and users get stable URLs, and we set no cookies.
export const routing = defineRouting({
  locales: ["de", "en"],
  defaultLocale: "de",
  localePrefix: "as-needed",
  localeDetection: false,
  localeCookie: false,
  pathnames: {
    "/": "/",
    "/e-rechnung-viewer": { de: "/e-rechnung-viewer", en: "/e-invoice-viewer" },
    "/impressum": { de: "/impressum", en: "/legal-notice" },
    "/datenschutz": { de: "/datenschutz", en: "/privacy" },
    "/nutzungsbedingungen": { de: "/nutzungsbedingungen", en: "/terms" },
    "/lizenzen": { de: "/lizenzen", en: "/licenses" },
    // German-only content (see DE_ONLY_PREFIXES): same slug in both locales, /en/... is a 404.
    "/xrechnung-oeffnen": "/xrechnung-oeffnen",
    "/zugferd-oeffnen": "/zugferd-oeffnen",
    "/xrechnung-in-pdf-umwandeln": "/xrechnung-in-pdf-umwandeln",
    "/xrechnung-validator": "/xrechnung-validator",
    "/ratgeber": "/ratgeber",
    "/ratgeber/[slug]": "/ratgeber/[slug]",
    "/fehlercodes": "/fehlercodes",
    "/fehlercodes/[code]": "/fehlercodes/[code]",
    "/glossar": "/glossar",
    "/ueber-uns": "/ueber-uns",
  },
});

/**
 * Routes that exist in German only (content not translated yet). For these: no `en` hreflang,
 * the English URL 404s, and the language switch leads to the English home page instead.
 */
export const DE_ONLY_PREFIXES = [
  "/xrechnung-oeffnen",
  "/zugferd-oeffnen",
  "/xrechnung-in-pdf-umwandeln",
  "/xrechnung-validator",
  "/ratgeber",
  "/fehlercodes",
  "/glossar",
  "/ueber-uns",
] as const;

export function isGermanOnly(pathname: string): boolean {
  return DE_ONLY_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
/** Routes without dynamic segments (usable as a plain href string). */
export type StaticPathname = Exclude<AppPathname, `${string}[${string}`>;
