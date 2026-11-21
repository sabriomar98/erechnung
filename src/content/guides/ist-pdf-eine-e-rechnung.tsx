import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const istPdfERechnung: Guide = {
  slug: "ist-pdf-eine-e-rechnung",
  keyword: "ist pdf eine e-rechnung",
  title: "Ist eine PDF eine E-Rechnung? Nein – das ist der Unterschied",
  description:
    "Ist eine PDF-Rechnung eine E-Rechnung? Nein. Was eine E-Rechnung ausmacht, wann PDF noch erlaubt ist und wie Sie in 10 Sekunden prüfen, was Sie bekommen haben.",
  h1: "Ist eine PDF eine E-Rechnung?",
  summary:
    "Nein. Eine normale PDF-Rechnung ist keine E-Rechnung, weil ihr der strukturierte, maschinenlesbare Teil (XML nach EN 16931) fehlt. Eine Ausnahme ist ZUGFeRD: ein PDF, in das eine XML-Rechnung eingebettet ist.",
  lead: (
    <p>
      <strong>
        Nein. Eine normale PDF-Rechnung ist keine E-Rechnung, weil ihr der strukturierte,
        maschinenlesbare Teil fehlt – eine XML-Datei nach der Norm EN 16931.
      </strong>{" "}
      Die Ausnahme ist ZUGFeRD: ein PDF, in das eine solche XML-Rechnung eingebettet ist. Ob Ihre
      Datei XML enthält, prüfen Sie in wenigen Sekunden mit unserem Viewer.
    </p>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      Eine E-Rechnung ist ein <strong>strukturierter Datensatz</strong>, kein Bild einer Rechnung.
    </>,
    <>PDF, Scan, Word-Datei oder Foto sind „sonstige Rechnungen“.</>,
    <>
      <strong>ZUGFeRD</strong> sieht aus wie ein PDF, enthält aber eine XML-Rechnung – und zählt als
      E-Rechnung (ab Version 2.0.1, außer Profile MINIMUM und BASIC-WL).
    </>,
    <>
      PDF bleibt bis Ende 2026 für alle erlaubt (mit Zustimmung des Empfängers), 2027 nur noch für
      Unternehmen bis 800.000 € Vorjahresumsatz.
    </>,
    <>Bei ZUGFeRD gilt im Zweifel der XML-Teil, nicht das, was im PDF steht.</>,
  ],
  sections: [
    {
      id: "unterschied",
      title: "Was ist der Unterschied zwischen PDF und E-Rechnung?",
      body: (
        <>
          <p>
            Eine PDF-Rechnung ist für Menschen gemacht: Sie sieht aus wie Papier, aber ein Programm
            kann die Angaben darin nicht zuverlässig auslesen. Eine E-Rechnung ist für Maschinen
            gemacht: Jede Angabe – Rechnungsnummer, Betrag, Steuersatz, IBAN – steht in einem
            eigenen, genau definierten Feld einer XML-Datei.
          </p>
          <p>
            Genau das verlangt das Gesetz: Eine E-Rechnung muss eine elektronische Verarbeitung
            ermöglichen (§ 14 Abs. 1 UStG). Deshalb müssen alle Pflichtangaben im strukturierten
            Teil stehen.
          </p>
          <DataTable
            caption="Papier, PDF, ZUGFeRD und XRechnung im Vergleich"
            head={["", "Für Menschen lesbar", "Maschinenlesbar (XML)", "E-Rechnung?"]}
            rows={[
              ["Papierrechnung", "Ja", "Nein", "Nein"],
              ["PDF per E-Mail", "Ja", "Nein", "Nein"],
              ["ZUGFeRD / Factur-X", "Ja (PDF)", "Ja (eingebettet)", "Ja*"],
              ["XRechnung", "Nur mit Viewer", "Ja", "Ja"],
            ]}
          />
          <p className="text-muted-foreground text-sm">
            * ab Version 2.0.1, außer den Profilen MINIMUM und BASIC-WL.
          </p>
        </>
      ),
    },
    {
      id: "pruefen",
      title: "Wie erkenne ich, ob meine PDF eine E-Rechnung ist?",
      body: (
        <>
          <p>Von außen sieht man es einem PDF nicht an. Prüfen Sie es so:</p>
          <ol>
            <li>
              Öffnen Sie den <NextLink href="/e-rechnung-viewer">E-Rechnung Viewer</NextLink> und
              ziehen Sie das PDF in das Feld. Die Datei bleibt dabei in Ihrem Browser.
            </li>
            <li>
              Enthält das PDF eine eingebettete XML-Rechnung, zeigt der Viewer das Format (z. B.
              „ZUGFeRD / Factur-X EN 16931“) und den Inhalt an.
            </li>
            <li>
              Enthält es keine XML, sehen Sie die Meldung „Das ist nur ein PDF, keine E-Rechnung“.
            </li>
          </ol>
          <Callout type="tip" title="Alternative ohne Tool">
            <p>
              In vielen PDF-Programmen finden Sie eingebettete Dateien unter „Anhänge“
              (Büroklammer). Heißt der Anhang <code>factur-x.xml</code> oder{" "}
              <code>zugferd-invoice.xml</code>, handelt es sich wahrscheinlich um eine
              ZUGFeRD-Rechnung.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "wann-erlaubt",
      title: "Wann darf ich noch PDF-Rechnungen verschicken?",
      body: (
        <>
          <DataTable
            caption="PDF-Rechnungen im B2B-Geschäft"
            head={["Zeitraum", "PDF-Rechnung erlaubt?"]}
            rows={[
              ["bis 31.12.2026", "Ja, für alle – wenn der Empfänger zustimmt"],
              ["1.1. – 31.12.2027", "Nur bei Vorjahresumsatz bis 800.000 € (und mit Zustimmung)"],
              ["ab 1.1.2028", "Nein (außer in den gesetzlichen Ausnahmen)"],
            ]}
          />
          <p>
            Für Rechnungen an Privatkunden, für Kleinbetragsrechnungen bis 250 € brutto und für
            Kleinunternehmer bleibt PDF auch danach zulässig. Mehr dazu im Ratgeber{" "}
            <NextLink href="/ratgeber/e-rechnung-ausnahmen">
              Ausnahmen von der E-Rechnungspflicht
            </NextLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "umwandeln",
      title: "Kann ich eine PDF in eine E-Rechnung umwandeln?",
      body: (
        <>
          <p>
            Nicht durch einfaches Umbenennen oder Speichern. Aus einer PDF-Rechnung wird erst eine
            E-Rechnung, wenn alle Angaben als strukturierte Daten erfasst und als XRechnung oder
            ZUGFeRD erzeugt werden. Das übernimmt in der Regel Ihr Rechnungsprogramm.
          </p>
          <p>
            Werkzeuge, die PDFs per Texterkennung „auslesen“, können helfen – die erzeugten Daten
            müssen Sie aber prüfen, denn maßgeblich ist am Ende der XML-Teil.
          </p>
          <p>
            Der umgekehrte Weg ist einfach: Eine XRechnung können Sie mit unserem Viewer als{" "}
            <NextLink href="/xrechnung-in-pdf-umwandeln">lesbare PDF speichern</NextLink> – etwa zum
            Ablegen oder Weiterleiten. Diese PDF ersetzt aber nicht die Original-E-Rechnung.
          </p>
        </>
      ),
    },
    {
      id: "zugferd-sonderfall",
      title: "Warum ist ZUGFeRD ein Sonderfall?",
      body: (
        <>
          <p>
            ZUGFeRD (international Factur-X) verbindet beides: ein normales, lesbares PDF/A-3 und
            eine eingebettete XML-Rechnung. Menschen lesen das PDF, die Buchhaltungssoftware liest
            das XML.
          </p>
          <p>
            Seit 2025 gilt: Weichen PDF und XML voneinander ab, ist der{" "}
            <strong>XML-Teil maßgebend</strong>. Das Bundesfinanzministerium empfiehlt deshalb, den
            XML-Teil selbst anzuzeigen, statt sich nur auf das PDF zu verlassen.
          </p>
          <p>
            Achtung bei den Profilen: ZUGFeRD MINIMUM und BASIC-WL enthalten nicht alle
            Rechnungsangaben im XML und gelten deshalb nicht als E-Rechnung.
          </p>
        </>
      ),
    },
    {
      id: "aufbewahren",
      title: "Muss ich zusätzlich eine PDF aufbewahren?",
      body: (
        <>
          <p>
            Aufzubewahren ist das Original: bei einer XRechnung die XML-Datei, bei ZUGFeRD das PDF
            mit eingebettetem XML – acht Jahre lang und unverändert (§ 14b UStG). Eine zusätzliche
            lesbare PDF dürfen Sie speichern, sie ersetzt das Original aber nicht.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Ist eine PDF-Rechnung per E-Mail eine E-Rechnung?",
      a: "Nein. Sie ist eine sonstige Rechnung, weil der strukturierte XML-Teil nach EN 16931 fehlt.",
    },
    {
      q: "Ist ZUGFeRD eine E-Rechnung?",
      a: "Ja, ab Version 2.0.1 – außer den Profilen MINIMUM und BASIC-WL. ZUGFeRD ist ein PDF mit eingebetteter XML-Rechnung.",
    },
    {
      q: "Wie erkenne ich, ob in meiner PDF eine E-Rechnung steckt?",
      a: "Ziehen Sie die Datei in einen E-Rechnung Viewer. Er zeigt das eingebettete XML an oder meldet, dass es nur ein PDF ist.",
    },
    {
      q: "Darf ich 2027 noch PDF-Rechnungen schicken?",
      a: "Nur wenn Ihr Gesamtumsatz 2026 höchstens 800.000 € betrug und der Empfänger zustimmt. Ab 2028 nur noch in den gesetzlichen Ausnahmen.",
    },
    {
      q: "Was gilt, wenn PDF und XML einer ZUGFeRD-Rechnung abweichen?",
      a: "Dann sind die Angaben im XML-Teil maßgebend.",
    },
    {
      q: "Ist eine eingescannte Rechnung eine E-Rechnung?",
      a: "Nein. Ein Scan ist ein Bild, keine strukturierte Rechnung.",
    },
    {
      q: "Kann ich eine XRechnung als PDF speichern?",
      a: "Ja, mit einem Viewer als lesbare Kopie. Aufbewahren müssen Sie trotzdem die Original-XML.",
    },
  ],
  sources: [SRC.bmfFaq, SRC.ustg14, SRC.ustg14b, SRC.eRechnungBund, SRC.ferd],
  related: [
    {
      href: "/zugferd-oeffnen",
      title: "ZUGFeRD öffnen",
      description: "Eingebettete XML aus dem PDF anzeigen.",
    },
    {
      href: "/xrechnung-in-pdf-umwandeln",
      title: "XRechnung in PDF umwandeln",
      description: "Lesbare PDF-Kopie einer XML-Rechnung erstellen.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "xrechnung-vs-zugferd" } },
      title: "XRechnung vs. ZUGFeRD",
      description: "Welches Format wann sinnvoll ist.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-pflicht-2027" } },
      title: "E-Rechnung Pflicht 2027",
      description: "Wer ab wann E-Rechnungen ausstellen muss.",
    },
  ],
  cta: {
    title: "Ist Ihre PDF eine E-Rechnung? Jetzt prüfen.",
    text: "Ziehen Sie die Datei in den Viewer – er zeigt das eingebettete XML oder meldet „nur ein PDF“. Ohne Upload.",
    label: "PDF prüfen",
    href: "/e-rechnung-viewer",
  },
};
