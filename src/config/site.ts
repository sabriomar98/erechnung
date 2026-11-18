// Brand and canonical origin. Until the domain is bought, Vercel's production URL is used.
export const SITE_NAME = "E-Rechnungslupe";

function origin(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3030";
}

export const SITE_URL = origin().replace(/\/$/, "");
export const BMF_EINVOICE_URL =
  "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html";
