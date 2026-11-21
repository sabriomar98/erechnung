import type { ReactNode } from "react";
import data from "./rules.generated.json";

export type RuleFlag = "fatal" | "warning" | "information";

export interface OfficialRule {
  id: string;
  set: "EN16931" | "XRechnung";
  flag: RuleFlag;
  /** Verbatim message from the official Schematron (KoSIT configuration). */
  message: string;
  tests: { UBL?: string; CII?: string };
}

export const RULES_SOURCE = { name: data.source, url: data.sourceUrl, licenses: data.licenses };

const RULES = new Map((data.rules as OfficialRule[]).map((r) => [r.id, r]));

export function getRule(id: string): OfficialRule {
  const r = RULES.get(id);
  if (!r) throw new Error(`Unknown rule ${id} — run "npm run rules"?`);
  return r;
}

export const allRules = () => data.rules as OfficialRule[];

/** Hand-written page for one code or a small group of closely related codes. */
export interface ErrorCodePage {
  /** URL slug = lower-case id of the primary code. */
  slug: string;
  /** Codes covered; the first is the primary one. Each id must exist in rules.generated.json. */
  codes: string[];
  /** Short German headline after the code, e.g. "Käuferreferenz (Leitweg-ID) fehlt". */
  title: string;
  /** Optional shorter <title> (≤ 60 characters incl. code) when `${code}: ${title}` is too long. */
  metaTitle?: string;
  /** Plain-language explanation (2–3 sentences). */
  summary: string;
  /** EN 16931 business terms involved. */
  terms: { id: string; name: string }[];
  causes: string[];
  fix: string[];
  /** UBL snippets; lines starting with "-" / "+" are highlighted as changed. */
  xml: { wrong: string; fixed: string; note?: ReactNode };
  related: string[];
  updated: string;
}
