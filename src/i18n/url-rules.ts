import { DYNAMIC_SLUGS } from "../content/slugs";
import { routing } from "./routing";

type Rewrite = { source: string; destination: string };
type Redirect = Rewrite & { permanent: boolean };

// Locale routing without a proxy: German (default) is served unprefixed, English under /en,
// each with localized slugs. Expressed as static rewrites/redirects so pages stay CDN-cacheable
// and we avoid Next 16's self-hosted proxy rewrite loop (vercel/next.js#95528).

type Pathnames = Record<string, string | Record<string, string>>;
const pathnames = routing.pathnames as Pathnames;

// next-intl uses [param] / [...param]; Next rewrites use :param / :param*.
const toPattern = (path: string) =>
  path.replace(/\[\.\.\.(\w+)\]/g, ":$1*").replace(/\[(\w+)\]/g, ":$1");
const join = (prefix: string, path: string) =>
  toPattern(path === "/" ? prefix || "/" : `${prefix}${path}`);

function entries() {
  return Object.entries(pathnames).flatMap(([internal, localized]) =>
    routing.locales.map((locale) => {
      const slug = typeof localized === "string" ? localized : localized[locale];
      const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
      return {
        locale,
        external: join(prefix, slug), // public URL
        internal: join(`/${locale}`, internal), // file-system route under app/[locale]
        unlocalizedPrefixed: join(prefix, internal), // e.g. /en/e-rechnung-viewer (duplicate)
      };
    }),
  );
}

export function localeRewrites(): { beforeFiles: Rewrite[] } {
  // Internal design routes live outside [locale] and must not be rewritten to German.
  const internalRoots = ["_next", "_vercel", "api", "og", "design-preview", "design-system"];
  const prefixes = [...routing.locales, ...internalRoots].join("|");
  return {
    beforeFiles: [
      // Unknown slug under a dynamic content prefix → static 404 (never a streamed soft-404).
      ...DYNAMIC_SLUGS.map(({ prefix, slugs }) => ({
        source: `${prefix}/:slug((?!(?:${slugs.join("|")})$)[^/]+)`,
        destination: `/${routing.defaultLocale}/gone`,
      })),
      ...entries()
        .filter((e) => e.external !== e.internal)
        .map((e) => ({ source: e.external, destination: e.internal })),
      // Any other unprefixed path without a file extension belongs to German, so unknown URLs
      // render the German 404 (and never reach [locale] with a bogus locale).
      {
        source: `/:path((?!(?:${prefixes})(?:/|$))(?!.*\\.).+)`,
        destination: `/${routing.defaultLocale}/:path`,
      },
    ],
  };
}

export function localeRedirects(): Redirect[] {
  const d = routing.defaultLocale;
  const dupes = entries()
    .filter((e) => e.locale !== d && e.unlocalizedPrefixed !== e.external)
    .map((e) => ({ source: e.unlocalizedPrefixed, destination: e.external, permanent: true }));
  return [
    ...dupes,
    // Explicit default-locale prefix → canonical unprefixed URL (German slugs = internal paths).
    { source: `/${d}`, destination: "/", permanent: true },
    { source: `/${d}/:path*`, destination: "/:path*", permanent: true },
  ];
}
