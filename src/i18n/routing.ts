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
  },
});

export type Locale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
