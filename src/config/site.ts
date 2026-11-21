// Brand and canonical origin. Until the domain is bought, Vercel's production URL is used.
export const SITE_NAME = "E-Rechnungslupe";
/** Public operator identity: brand only, no personal data (operator decision, 21/11/2026). */
export const OPERATOR_NAME = "Toumaï Digital Solutions";
/** Dedicated address, forwarded privately (Cloudflare Email Routing). */
export const CONTACT_EMAIL = "kontakt@erechnungslupe.de";

function origin(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3030";
}

export const SITE_URL = origin().replace(/\/$/, "");
export const BMF_EINVOICE_URL =
  "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html";

/**
 * Indexing is opt-in: only when NEXT_PUBLIC_ALLOW_INDEXING=true on the production environment.
 * While false, every response carries `noindex` (meta tag + X-Robots-Tag header) so search engines
 * drop the pages while the Impressum still has placeholders (go-live switch). robots.txt stays open.
 */
export const ALLOW_INDEXING =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" &&
  (process.env.VERCEL_ENV === "production" || !process.env.VERCEL_ENV);
