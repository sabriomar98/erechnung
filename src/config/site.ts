// Brand and canonical origin. Domain is not purchased yet: set NEXT_PUBLIC_SITE_URL per environment.
export const SITE_NAME = "E-Rechnungslupe";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3030").replace(
  /\/$/,
  "",
);
export const BMF_EINVOICE_URL =
  "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html";
