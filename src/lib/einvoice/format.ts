// Display helpers shared by the HTML view and the PDF export. Pure functions, no DOM.

export type UiLocale = "de" | "en";

const intlLocale = (l: UiLocale) => (l === "de" ? "de-DE" : "en-GB");

export function formatAmount(
  value: string | undefined,
  currency: string | undefined,
  locale: UiLocale,
) {
  if (value == null || value === "") return "";
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  try {
    return new Intl.NumberFormat(intlLocale(locale), {
      style: currency ? "currency" : "decimal",
      currency: currency || undefined,
      minimumFractionDigits: 2,
      maximumFractionDigits: Math.max(2, decimals(value)),
    }).format(n);
  } catch {
    // Unknown currency code in the file: show number + raw code.
    return `${new Intl.NumberFormat(intlLocale(locale), { minimumFractionDigits: 2 }).format(n)} ${currency}`;
  }
}

export function formatNumber(value: string | undefined, locale: UiLocale) {
  if (value == null || value === "") return "";
  const n = Number(value);
  if (!Number.isFinite(n)) return value;
  return new Intl.NumberFormat(intlLocale(locale), {
    maximumFractionDigits: decimals(value),
  }).format(n);
}

export function formatPercent(value: string | undefined, locale: UiLocale) {
  return value == null || value === "" ? "" : `${formatNumber(value, locale)} %`;
}

export function formatDate(iso: string | undefined, locale: UiLocale) {
  if (!iso) return "";
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  return new Intl.DateTimeFormat(intlLocale(locale), { timeZone: "UTC" }).format(
    new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])),
  );
}

export function formatIban(iban: string | undefined) {
  if (!iban) return "";
  const compact = iban.replace(/\s+/g, "");
  return /^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(compact) ? compact.replace(/(.{4})/g, "$1 ").trim() : iban;
}

function decimals(v: string) {
  return v.includes(".") ? v.split(".")[1].length : 0;
}

// UN/ECE Recommendation 20 unit codes most used in German invoices; others shown as code.
const UNITS: Record<string, [de: string, en: string]> = {
  C62: ["Stk.", "pcs"],
  H87: ["Stk.", "pcs"],
  XPP: ["Stk.", "pcs"],
  EA: ["Stk.", "pcs"],
  HUR: ["Std.", "h"],
  MIN: ["Min.", "min"],
  DAY: ["Tag(e)", "day(s)"],
  WEE: ["Woche(n)", "week(s)"],
  MON: ["Monat(e)", "month(s)"],
  ANN: ["Jahr(e)", "year(s)"],
  KGM: ["kg", "kg"],
  GRM: ["g", "g"],
  TNE: ["t", "t"],
  MTR: ["m", "m"],
  KMT: ["km", "km"],
  MTK: ["m²", "m²"],
  MTQ: ["m³", "m³"],
  LTR: ["l", "l"],
  LS: ["pauschal", "lump sum"],
  SET: ["Satz", "set"],
  P1: ["%", "%"],
  KWH: ["kWh", "kWh"],
};

export function unitLabel(code: string | undefined, locale: UiLocale) {
  if (!code) return "";
  const u = UNITS[code];
  return u ? u[locale === "de" ? 0 : 1] : code;
}

// UNTDID 4461 payment means.
const PAYMENT_MEANS: Record<string, [string, string]> = {
  "1": ["Nicht angegeben", "Not defined"],
  "10": ["Barzahlung", "Cash"],
  "20": ["Scheck", "Cheque"],
  "30": ["Überweisung", "Credit transfer"],
  "31": ["Überweisung", "Debit transfer"],
  "42": ["Zahlung auf Bankkonto", "Payment to bank account"],
  "48": ["Kartenzahlung", "Bank card"],
  "49": ["Lastschrift", "Direct debit"],
  "54": ["Kreditkarte", "Credit card"],
  "55": ["Debitkarte", "Debit card"],
  "57": ["Dauerauftrag", "Standing agreement"],
  "58": ["SEPA-Überweisung", "SEPA credit transfer"],
  "59": ["SEPA-Lastschrift", "SEPA direct debit"],
  "68": ["Online-Zahlungsdienst", "Online payment service"],
  "97": ["Verrechnung", "Clearing between partners"],
  ZZZ: ["Sonstige", "Other"],
};

export function paymentMeansLabel(code: string | undefined, locale: UiLocale) {
  if (!code) return "";
  const m = PAYMENT_MEANS[code];
  return m ? m[locale === "de" ? 0 : 1] : code;
}

// UNTDID 1001 document types used in XRechnung.
const TYPE_CODES: Record<string, [string, string]> = {
  "326": ["Teilrechnung", "Partial invoice"],
  "380": ["Rechnung", "Commercial invoice"],
  "381": ["Gutschrift (Rechnungskorrektur)", "Credit note"],
  "384": ["Rechnungskorrektur", "Corrected invoice"],
  "389": ["Gutschrift (Selbstfakturierung)", "Self-billed invoice"],
  "875": ["Abschlagsrechnung (Bau)", "Partial construction invoice"],
  "876": ["Teilschlussrechnung (Bau)", "Partial final construction invoice"],
  "877": ["Schlussrechnung (Bau)", "Final construction invoice"],
};

export function typeCodeLabel(code: string | undefined, locale: UiLocale) {
  if (!code) return "";
  const t = TYPE_CODES[code];
  return t ? `${t[locale === "de" ? 0 : 1]} (${code})` : code;
}
