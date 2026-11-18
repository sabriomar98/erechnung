import type { ProfileInfo } from "./types";

/**
 * Classify the specification identifier (BT-24: UBL CustomizationID / CII GuidelineID).
 * Labels are format names (not translated). Source for the e-invoice status:
 * BMF FAQ 7 — ZUGFeRD ≥ 2.0.1 qualifies "mit Ausnahme der Profile MINIMUM und BASIC-WL".
 */
export function classifyProfile(rawId: string | undefined): ProfileInfo {
  const id = (rawId ?? "").trim();
  const lower = id.toLowerCase();

  if (lower.includes("xeinkauf.de:kosit:extension:xrechnung")) {
    return { id, label: `XRechnung ${version(lower)} (Extension)`, isEInvoice: true };
  }
  if (lower.includes("xeinkauf.de:kosit:xrechnung")) {
    return { id, label: `XRechnung ${version(lower)}`, isEInvoice: true };
  }
  if (lower.includes("peppol.eu:2017:poacc:billing")) {
    return { id, label: "Peppol BIS Billing 3.0", isEInvoice: true };
  }
  if (/(factur-x\.eu:1p0|zugferd\.de:2p0):minimum/.test(lower)) {
    return {
      id,
      label: "ZUGFeRD / Factur-X MINIMUM",
      isEInvoice: false,
      zugferdProfile: "MINIMUM",
    };
  }
  if (/(factur-x\.eu:1p0|zugferd\.de:2p0):basicwl/.test(lower)) {
    return {
      id,
      label: "ZUGFeRD / Factur-X BASIC WL",
      isEInvoice: false,
      zugferdProfile: "BASIC WL",
    };
  }
  if (/(factur-x\.eu:1p0|zugferd\.de:2p0):basic/.test(lower)) {
    return { id, label: "ZUGFeRD / Factur-X BASIC", isEInvoice: true };
  }
  if (/(factur-x\.eu:1p0|zugferd\.de:2p0):extended/.test(lower)) {
    return { id, label: "ZUGFeRD / Factur-X EXTENDED", isEInvoice: true };
  }
  if (lower === "urn:cen.eu:en16931:2017") {
    return { id, label: "EN 16931 (ZUGFeRD / Factur-X EN 16931)", isEInvoice: true };
  }
  if (lower.startsWith("urn:cen.eu:en16931:2017")) {
    return { id, label: "EN 16931", isEInvoice: true };
  }
  return { id, label: id || "unbekannt / unknown", isEInvoice: true };
}

function version(lower: string): string {
  return /xrechnung_(\d+\.\d+)/.exec(lower)?.[1] ?? "";
}
