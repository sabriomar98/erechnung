import { eAusnahmen } from "./e-rechnung-ausnahmen";
import { eEmpfangen } from "./e-rechnung-empfangen";
import { eKleinunternehmer } from "./e-rechnung-kleinunternehmer";
import { ePflicht2027 } from "./e-rechnung-pflicht-2027";
import { istPdfERechnung } from "./ist-pdf-eine-e-rechnung";
import { leitwegId } from "./leitweg-id";
import type { Guide } from "./types";
import { xrVsZf } from "./xrechnung-vs-zugferd";

/** All published guides, in hub order (pillar first). */
export const GUIDES: Guide[] = [
  ePflicht2027,
  eKleinunternehmer,
  istPdfERechnung,
  eEmpfangen,
  eAusnahmen,
  xrVsZf,
  leitwegId,
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
