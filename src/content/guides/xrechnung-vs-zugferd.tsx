import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const xrVsZf: Guide = {
  slug: "xrechnung-vs-zugferd",
  keyword: "xrechnung vs zugferd",
  title: "XRechnung vs. ZUGFeRD: Unterschiede & welches Format?",
  description:
    "XRechnung vs. ZUGFeRD: reine XML-Datei oder PDF mit XML? Unterschiede, ZUGFeRD-Profile, UBL vs. CII und welches Format Sie für Behörden und Firmen brauchen.",
  h1: "XRechnung vs. ZUGFeRD: Was ist der Unterschied?",
  summary:
    "XRechnung ist eine reine XML-Datei ohne Sichtteil, ZUGFeRD ist ein PDF mit eingebetteter XML-Rechnung. Beide sind in Deutschland gültige E-Rechnungen nach EN 16931; Behörden verlangen meist XRechnung, im B2B-Geschäft sind beide üblich.",
  lead: (
    <p>
      <strong>
        XRechnung ist eine reine XML-Datei ohne Sichtteil, ZUGFeRD ist ein PDF mit eingebetteter
        XML-Rechnung. Beide sind in Deutschland gültige E-Rechnungen nach EN 16931.
      </strong>{" "}
      Öffentliche Auftraggeber verlangen in der Regel XRechnung; zwischen Unternehmen sind beide
      Formate üblich.
    </p>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      <strong>XRechnung:</strong> nur XML, für Maschinen gemacht; Standard der KoSIT für die
      öffentliche Verwaltung.
    </>,
    <>
      <strong>ZUGFeRD / Factur-X:</strong> PDF/A-3 + XML; Menschen lesen das PDF, Software das XML.
    </>,
    <>
      Beide gelten als E-Rechnung – ZUGFeRD ab Version 2.0.1 und <strong>nicht</strong> in den
      Profilen MINIMUM und BASIC-WL.
    </>,
    <>
      XRechnung gibt es in zwei Syntaxen: <strong>UBL</strong> und <strong>CII</strong>. ZUGFeRD
      verwendet CII.
    </>,
    <>Bei ZUGFeRD ist im Zweifel der XML-Teil maßgebend, nicht das PDF-Bild.</>,
  ],
  sections: [
    {
      id: "vergleich",
      title: "XRechnung und ZUGFeRD im direkten Vergleich",
      body: (
        <DataTable
          caption="XRechnung und ZUGFeRD im Vergleich"
          head={["", "XRechnung", "ZUGFeRD / Factur-X"]}
          rows={[
            ["Aufbau", "reine XML-Datei", "PDF/A-3 mit eingebetteter XML"],
            ["Für Menschen lesbar", "nur mit Viewer", "ja, als PDF"],
            ["Herausgeber", "KoSIT (öffentliche Verwaltung)", "FeRD (DE) / FNFE-MPE (FR)"],
            ["Syntax", "UBL oder CII", "CII"],
            [
              "Norm",
              "EN 16931 mit deutschen Zusatzregeln (CIUS)",
              "EN 16931 (Profil EN 16931) oder Erweiterungen",
            ],
            [
              "Typischer Einsatz",
              "Rechnungen an Behörden, zunehmend B2B",
              "B2B, wenn Empfänger auch ein PDF erwartet",
            ],
            ["Gültig als E-Rechnung", "ja", "ab 2.0.1, außer MINIMUM und BASIC-WL"],
          ]}
        />
      ),
    },
    {
      id: "was-ist-xrechnung",
      title: "Was ist eine XRechnung?",
      body: (
        <>
          <p>
            Die XRechnung ist der deutsche Standard für elektronische Rechnungen an die öffentliche
            Verwaltung. Sie basiert auf der europäischen Norm EN 16931 und ergänzt sie um deutsche
            Regeln – etwa die Pflicht zur Käuferreferenz (bei Behörden die Leitweg-ID) und zu
            Kontaktdaten des Verkäufers. Die aktuelle Hauptversion ist XRechnung 3.0.
          </p>
          <p>
            Eine XRechnung hat keinen Sichtteil. Um sie zu lesen, brauchen Sie einen Viewer – etwa
            unseren <NextLink href="/xrechnung-oeffnen">XRechnung Viewer</NextLink>.
          </p>
        </>
      ),
    },
    {
      id: "was-ist-zugferd",
      title: "Was ist ZUGFeRD?",
      body: (
        <>
          <p>
            ZUGFeRD wird vom Forum elektronische Rechnung Deutschland (FeRD) entwickelt und ist seit
            Version 2 technisch identisch mit dem französischen Factur-X. Eine ZUGFeRD-Rechnung ist
            ein PDF/A-3, in das eine XML-Rechnung (Syntax CII) eingebettet ist.
          </p>
          <p>
            Der Vorteil: Empfänger ohne E-Rechnungssoftware können das PDF wie gewohnt öffnen,
            während die Buchhaltung das XML automatisch verarbeitet.
          </p>
        </>
      ),
    },
    {
      id: "profile",
      title: "Welche ZUGFeRD-Profile gibt es?",
      body: (
        <>
          <DataTable
            caption="ZUGFeRD-Profile"
            head={["Profil", "Inhalt", "E-Rechnung nach UStG?"]}
            rows={[
              ["MINIMUM", "nur wenige Kopfdaten", "Nein"],
              ["BASIC WL", "Kopfdaten ohne Positionen", "Nein"],
              ["BASIC", "inkl. Positionen, einfach", "Ja"],
              ["EN 16931 (COMFORT)", "vollständig nach EN 16931", "Ja"],
              ["EXTENDED", "EN 16931 plus Zusatzfelder", "Ja"],
              ["XRECHNUNG", "ZUGFeRD-Hülle mit XRechnung-Inhalt", "Ja"],
            ]}
          />
          <Callout type="warn" title="Achtung bei MINIMUM und BASIC-WL">
            <p>
              Diese beiden Profile enthalten nicht alle Pflichtangaben im XML und gelten laut BMF
              nicht als E-Rechnung. Unser Viewer weist darauf hin, wenn er ein solches Profil
              erkennt.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "ubl-cii",
      title: "UBL oder CII – was ist der Unterschied?",
      body: (
        <>
          <p>
            UBL (Universal Business Language, OASIS) und CII (Cross Industry Invoice, UN/CEFACT)
            sind zwei XML-Syntaxen für denselben Inhalt nach EN 16931. Die Felder heißen anders, die
            Bedeutung ist gleich – jedes Feld hat eine Kennung wie BT-1 (Rechnungsnummer).
          </p>
          <p>
            Für Sie als Empfänger macht das keinen Unterschied: Gute Viewer und Programme lesen
            beide. Unser Viewer erkennt die Syntax automatisch und zeigt sie an.
          </p>
        </>
      ),
    },
    {
      id: "welches-format",
      title: "Welches Format sollte ich verwenden?",
      body: (
        <>
          <ul>
            <li>
              <strong>Rechnung an eine Behörde:</strong> XRechnung (oft mit Leitweg-ID und über das
              Portal des Auftraggebers).
            </li>
            <li>
              <strong>Rechnung an Unternehmen:</strong> XRechnung oder ZUGFeRD (Profil EN 16931 oder
              höher) – stimmen Sie das Format mit Ihren Kunden ab.
            </li>
            <li>
              <strong>Gemischte Kundschaft mit vielen kleinen Firmen:</strong> ZUGFeRD ist oft
              einfacher, weil jeder Empfänger das PDF öffnen kann.
            </li>
          </ul>
          <p>
            Wichtig ist nicht das Format allein, sondern dass alle Pflichtangaben korrekt im XML
            stehen.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Ist ZUGFeRD eine E-Rechnung?",
      a: "Ja, ab Version 2.0.1 und mit Ausnahme der Profile MINIMUM und BASIC-WL.",
    },
    {
      q: "Was ist der Unterschied zwischen XRechnung und ZUGFeRD?",
      a: "XRechnung ist eine reine XML-Datei; ZUGFeRD ist ein PDF, in das eine XML-Rechnung eingebettet ist. Beide erfüllen EN 16931.",
    },
    {
      q: "Welches Format verlangen Behörden?",
      a: "Öffentliche Auftraggeber verlangen in der Regel eine XRechnung, oft mit Leitweg-ID.",
    },
    {
      q: "Ist Factur-X dasselbe wie ZUGFeRD?",
      a: "Seit ZUGFeRD 2 sind beide technisch identisch; Factur-X ist der französische Name.",
    },
    {
      q: "Was bedeuten UBL und CII?",
      a: "Zwei XML-Syntaxen für denselben Inhalt nach EN 16931. XRechnung gibt es in beiden, ZUGFeRD nutzt CII.",
    },
    {
      q: "Kann ich eine XRechnung ohne Software öffnen?",
      a: "Mit einem Viewer im Browser, z. B. hier kostenlos und ohne Upload.",
    },
  ],
  sources: [SRC.bmfFaq, SRC.kositXr, SRC.ferd],
  related: [
    {
      href: "/xrechnung-oeffnen",
      title: "XRechnung öffnen",
      description: "XML-Rechnung lesbar anzeigen.",
    },
    {
      href: "/zugferd-oeffnen",
      title: "ZUGFeRD öffnen",
      description: "Eingebettete XML aus dem PDF lesen.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "ist-pdf-eine-e-rechnung" } },
      title: "Ist eine PDF eine E-Rechnung?",
      description: "Warum ein PDF allein nicht reicht.",
    },
    { href: "/glossar", title: "Glossar", description: "EN 16931, CIUS, UBL, CII und mehr." },
  ],
  cta: {
    title: "XRechnung oder ZUGFeRD erhalten?",
    text: "Der Viewer erkennt Format, Syntax und Profil automatisch – und zeigt die Rechnung lesbar an.",
    label: "Datei öffnen",
    href: "/e-rechnung-viewer",
  },
};
