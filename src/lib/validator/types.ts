/** Result produced by public/validator/worker.js (source: scripts/validator/worker.js). */
export type FindingLevel = "error" | "warning" | "information";

export interface Finding {
  id: string;
  set: "EN16931" | "XRechnung";
  level: FindingLevel;
  /** Verbatim message of the official Schematron rule. */
  message: string;
  /** XPath of the offending node. */
  location: string;
}

export type ValidationStatus =
  "valid" | "invalid" | "xsd-invalid" | "not-xml" | "unsupported-root" | "unknown-profile";

export interface ValidationReport {
  source: string;
  status: ValidationStatus;
  scenario: string | null;
  kind: "ubl-invoice" | "ubl-creditnote" | "cii" | null;
  customizationId: string | null;
  root?: string;
  wellFormed: boolean;
  xsd: { valid: boolean | null; errors: { message: string; line: number | null }[] };
  findings: Finding[];
  ms: number;
}
