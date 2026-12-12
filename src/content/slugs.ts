// Lightweight (no JSX) list of every dynamic content slug. Used by next.config rewrites so that
// unknown slugs get a real 404 on the first request (notFound() inside a streamed page would
// otherwise answer 200 once). A test keeps this list in sync with the content registries.
export const GUIDE_SLUGS = [
  "e-rechnung-pflicht-2027",
  "e-rechnung-kleinunternehmer",
  "ist-pdf-eine-e-rechnung",
  "e-rechnung-empfangen",
  "e-rechnung-ausnahmen",
  "xrechnung-vs-zugferd",
  "leitweg-id",
] as const;

export const ERROR_SLUGS = [
  "br-de-15",
  "br-de-21",
  "br-de-tmp-32",
  "br-de-17",
  "br-de-18",
  "br-de-2",
  "br-de-3",
  "br-de-1",
  "br-de-19",
  "br-de-16",
  "br-de-14",
  "br-de-26",
  "br-de-22",
  "peppol-en16931-r010",
  "br-co-10",
  "br-co-16",
  "br-co-15",
  "br-s-08",
  "br-e-10",
  "br-co-09",
  "br-co-13",
  "br-co-17",
  "br-co-04",
  "br-cl-23",
  "br-cl-14",
  "br-co-26",
  "peppol-en16931-r001",
  "br-s-01",
] as const;

export const DYNAMIC_SLUGS = [
  { prefix: "/ratgeber", slugs: GUIDE_SLUGS },
  { prefix: "/fehlercodes", slugs: ERROR_SLUGS },
] as const;
