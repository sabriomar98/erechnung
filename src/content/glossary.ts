// Glossary terms. Definitions only state facts verified against BMF / KoSIT / FeRD sources.
export interface Term {
  id: string; // anchor, e.g. "en-16931"
  term: string;
  short: string; // one-sentence definition (also used as DefinedTerm description)
  more?: string;
  link?: { href: string; label: string };
}

export const GLOSSARY: Term[] = [
  {
    id: "e-rechnung",
    term: "E-Rechnung",
    short:
      "Eine Rechnung in einem strukturierten elektronischen Format nach EN 16931, die eine automatische Weiterverarbeitung ermöglicht.",
    more: "Eine PDF-Datei ist keine E-Rechnung. Alle umsatzsteuerlichen Pflichtangaben müssen im strukturierten Teil (XML) stehen.",
    link: { href: "/ratgeber/ist-pdf-eine-e-rechnung", label: "Ist eine PDF eine E-Rechnung?" },
  },
  {
    id: "xrechnung",
    term: "XRechnung",
    short:
      "Der deutsche Standard für E-Rechnungen als reine XML-Datei, entwickelt von der KoSIT für die öffentliche Verwaltung.",
    more: "Er basiert auf EN 16931 und ergänzt sie um deutsche Regeln (CIUS). Aktuelle Hauptversion: 3.0.",
    link: { href: "/xrechnung-oeffnen", label: "XRechnung öffnen" },
  },
  {
    id: "zugferd",
    term: "ZUGFeRD",
    short:
      "Ein Hybridformat: ein PDF/A-3 mit eingebetteter XML-Rechnung, entwickelt vom Forum elektronische Rechnung Deutschland (FeRD).",
    more: "Gilt ab Version 2.0.1 als E-Rechnung, außer in den Profilen MINIMUM und BASIC-WL.",
    link: { href: "/zugferd-oeffnen", label: "ZUGFeRD öffnen" },
  },
  {
    id: "factur-x",
    term: "Factur-X",
    short:
      "Der französische Name für das mit ZUGFeRD 2 technisch identische Hybridformat aus PDF und XML.",
  },
  {
    id: "en-16931",
    term: "EN 16931",
    short: "Die europäische Norm für die semantische Datenstruktur elektronischer Rechnungen.",
    more: "Sie legt fest, welche Angaben eine E-Rechnung enthält (Business Terms wie BT-1 und Gruppen wie BG-25) und in welchen Syntaxen (UBL, CII) sie übermittelt wird.",
  },
  {
    id: "cius",
    term: "CIUS",
    short:
      "„Core Invoice Usage Specification“: eine nationale Einschränkung bzw. Ergänzung der EN 16931. Die XRechnung ist die deutsche CIUS.",
  },
  {
    id: "ubl",
    term: "UBL",
    short:
      "Universal Business Language (OASIS): eine der beiden XML-Syntaxen für E-Rechnungen nach EN 16931.",
  },
  {
    id: "cii",
    term: "CII",
    short:
      "Cross Industry Invoice (UN/CEFACT): die zweite XML-Syntax nach EN 16931; ZUGFeRD und Factur-X verwenden sie.",
  },
  {
    id: "pdf-a-3",
    term: "PDF/A-3",
    short:
      "Eine PDF-Variante für Langzeitarchivierung, die das Einbetten beliebiger Dateien erlaubt – bei ZUGFeRD die XML-Rechnung.",
  },
  {
    id: "leitweg-id",
    term: "Leitweg-ID",
    short:
      "Die Adresse eines öffentlichen Auftraggebers für E-Rechnungen, angegeben im Feld Käuferreferenz (BT-10).",
    link: { href: "/ratgeber/leitweg-id", label: "Leitweg-ID erklärt" },
  },
  {
    id: "bt-10",
    term: "Käuferreferenz (BT-10)",
    short:
      "Das Feld „Buyer reference“ der EN 16931. In der XRechnung ist es Pflicht; bei Behörden enthält es die Leitweg-ID.",
    link: { href: "/fehlercodes/br-de-15", label: "Fehler BR-DE-15" },
  },
  {
    id: "peppol",
    term: "Peppol",
    short:
      "Ein internationales Netzwerk zum Austausch elektronischer Dokumente zwischen Unternehmen und Behörden; Peppol BIS Billing 3.0 ist ein Rechnungsformat auf Basis von UBL.",
  },
  {
    id: "kosit",
    term: "KoSIT",
    short:
      "Die Koordinierungsstelle für IT-Standards: Herausgeberin der XRechnung sowie des offiziellen Validators und der Prüfregeln.",
  },
  {
    id: "ferd",
    term: "FeRD",
    short:
      "Das Forum elektronische Rechnung Deutschland, Herausgeber von ZUGFeRD; angesiedelt bei der AWV.",
  },
  {
    id: "schematron",
    term: "Schematron",
    short:
      "Eine Regelsprache zur Prüfung von XML. Die Fehlercodes wie BR-DE-15 stammen aus Schematron-Regeln.",
    link: { href: "/fehlercodes", label: "Fehlercodes" },
  },
  {
    id: "steuerkategorie",
    term: "Umsatzsteuerkategorie (BT-151)",
    short:
      "Der Code, der je Rechnungsposition angibt, wie die Umsatzsteuer behandelt wird, z. B. S (Regelsteuersatz), Z (0 %), E (befreit) oder AE (Reverse Charge).",
    link: { href: "/fehlercodes/br-co-04", label: "Fehler BR-CO-04" },
  },
  {
    id: "bt-109",
    term: "Gesamtbetrag netto (BT-109)",
    short:
      "Der Rechnungsbetrag ohne Umsatzsteuer. Er muss der Summe der Positionsbeträge abzüglich Nachlässen und zuzüglich Zuschlägen entsprechen.",
    link: { href: "/fehlercodes/br-co-13", label: "Fehler BR-CO-13" },
  },
  {
    id: "validierung",
    term: "Validierung",
    short:
      "Die automatische Prüfung einer E-Rechnung gegen Schema und Regeln. Laut BMF ist sie keine Voraussetzung für die steuerliche Anerkennung, aber sinnvoll.",
  },
  {
    id: "sonstige-rechnung",
    term: "Sonstige Rechnung",
    short: "Jede Rechnung, die keine E-Rechnung ist, z. B. Papier oder PDF.",
  },
  {
    id: "kleinunternehmer",
    term: "Kleinunternehmer",
    short:
      "Unternehmer, die nach § 19 UStG keine Umsatzsteuer ausweisen (seit 2025: höchstens 25.000 € Vorjahres- und 100.000 € Umsatz im laufenden Jahr, netto).",
    link: {
      href: "/ratgeber/e-rechnung-kleinunternehmer",
      label: "E-Rechnung für Kleinunternehmer",
    },
  },
  {
    id: "edi",
    term: "EDI",
    short:
      "Elektronischer Datenaustausch (z. B. EDIFACT). Ein EDI-Verfahren, das nicht EN-16931-konform ist, darf noch bis Ende 2027 genutzt werden.",
  },
  {
    id: "gobd",
    term: "GoBD",
    short:
      "Die „Grundsätze zur ordnungsmäßigen Führung und Aufbewahrung von Büchern, Aufzeichnungen und Unterlagen in elektronischer Form“ der Finanzverwaltung.",
    link: { href: "/ratgeber/e-rechnung-empfangen", label: "E-Rechnung empfangen und archivieren" },
  },
];
