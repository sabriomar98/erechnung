import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const eKleinunternehmer: Guide = {
  slug: "e-rechnung-kleinunternehmer",
  keyword: "e rechnung pflicht kleinunternehmer",
  title: "E-Rechnung Kleinunternehmer: Pflicht, Empfang & Tipps",
  description:
    "E-Rechnung für Kleinunternehmer: Ausstellen müssen Sie nicht, empfangen schon – seit 2025. Was gilt nach § 19 UStG, welche Grenzen 2025 gelten und was zu tun ist.",
  h1: "E-Rechnung für Kleinunternehmer: Was gilt nach § 19 UStG?",
  summary:
    "Kleinunternehmer nach § 19 UStG müssen keine E-Rechnungen ausstellen – auch nicht ab 2027 oder 2028. Empfangen können müssen sie E-Rechnungen aber seit dem 1. Januar 2025, wofür ein E-Mail-Postfach genügt.",
  lead: (
    <p>
      <strong>
        Kleinunternehmer nach § 19 UStG müssen keine E-Rechnungen ausstellen – weder 2027 noch 2028.
        Empfangen können müssen sie E-Rechnungen aber seit dem 1. Januar 2025; dafür genügt ein
        E-Mail-Postfach.
      </strong>{" "}
      Wer die Umsatzgrenzen überschreitet, verliert den Status und fällt unter die allgemeinen
      Regeln.
    </p>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      <strong>Ausstellen:</strong> Für Leistungen von Kleinunternehmern ist keine E-Rechnung nötig
      (§ 34a UStDV). Papier oder PDF bleiben erlaubt.
    </>,
    <>
      <strong>Empfangen:</strong> Pflicht seit 1.1.2025 – Sie dürfen eine E-Rechnung eines
      Lieferanten nicht ablehnen.
    </>,
    <>
      <strong>Grenzen seit 2025:</strong> höchstens 25.000 € Umsatz (netto) im Vorjahr und 100.000 €
      im laufenden Jahr.
    </>,
    <>
      Wird die 100.000-€-Grenze im laufenden Jahr überschritten, endet der Status sofort – ab dann
      gelten die normalen Regeln, auch für die E-Rechnung.
    </>,
    <>Eine freiwillige E-Rechnung ist erlaubt und bei Geschäftskunden oft willkommen.</>,
  ],
  sections: [
    {
      id: "ausstellen",
      title: "Müssen Kleinunternehmer E-Rechnungen schreiben?",
      body: (
        <>
          <p>
            Nein. § 34a UStDV nimmt Rechnungen von Kleinunternehmern von der Pflicht zur E-Rechnung
            aus. Das gilt unabhängig vom Jahr – also auch nach dem 1. Januar 2028, wenn alle anderen
            Unternehmen E-Rechnungen ausstellen müssen.
          </p>
          <p>
            Sie dürfen Ihre Rechnungen weiter auf Papier oder als PDF schicken. Eine E-Rechnung
            dürfen Sie freiwillig ausstellen – viele Geschäftskunden verarbeiten sie lieber, weil
            sie automatisch gebucht werden kann.
          </p>
          <Callout type="info" title="Hinweis auf der Rechnung">
            <p>
              Unabhängig vom Format braucht Ihre Rechnung weiterhin einen Hinweis auf die
              Steuerbefreiung als Kleinunternehmer.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "empfangen",
      title: "Müssen Kleinunternehmer E-Rechnungen empfangen?",
      body: (
        <>
          <p>
            Ja. Seit dem 1. Januar 2025 müssen <strong>alle</strong> inländischen Unternehmen
            E-Rechnungen empfangen können – Kleinunternehmer eingeschlossen. Schickt Ihnen ein
            Lieferant eine XRechnung oder ZUGFeRD-Datei, dürfen Sie diese nicht zurückweisen.
          </p>
          <p>
            Für den Empfang genügt laut Bundesfinanzministerium ein E-Mail-Postfach. Um die
            XML-Datei lesen zu können, brauchen Sie eine Anzeige – zum Beispiel unseren{" "}
            <NextLink href="/e-rechnung-viewer">kostenlosen E-Rechnung Viewer</NextLink>, der die
            Datei im Browser öffnet, ohne sie hochzuladen.
          </p>
        </>
      ),
    },
    {
      id: "grenzen",
      title: "Welche Umsatzgrenzen gelten seit 2025?",
      body: (
        <>
          <p>
            Mit dem Jahressteuergesetz 2024 wurden die Grenzen zum 1. Januar 2025 angehoben und sind
            seitdem Nettogrenzen:
          </p>
          <DataTable
            caption="Umsatzgrenzen der Kleinunternehmerregelung"
            head={["", "bis 31.12.2024", "seit 1.1.2025"]}
            rows={[
              ["Umsatz im Vorjahr", "22.000 €", "25.000 € (netto)"],
              ["Umsatz im laufenden Jahr", "50.000 € (Prognose)", "100.000 € (feste Grenze)"],
            ]}
          />
          <p>
            Neu ist: Wer im laufenden Jahr die 100.000-€-Grenze überschreitet, ist ab genau diesem
            Umsatz kein Kleinunternehmer mehr. Im Gründungsjahr gilt die Grenze von 25.000 €.
          </p>
        </>
      ),
    },
    {
      id: "status-verlieren",
      title: "Was passiert, wenn ich kein Kleinunternehmer mehr bin?",
      body: (
        <>
          <p>
            Dann gelten für Sie die allgemeinen Regeln – auch bei der E-Rechnung. Ob Sie sofort
            E-Rechnungen ausstellen müssen, hängt vom Datum ab:
          </p>
          <ul>
            <li>
              <strong>2026:</strong> Alle Unternehmen dürfen noch sonstige Rechnungen ausstellen
              (PDF mit Zustimmung des Empfängers).
            </li>
            <li>
              <strong>2027:</strong> Bei einem Vorjahresumsatz bis 800.000 € gilt die Übergangsfrist
              noch – PDF bleibt mit Zustimmung möglich.
            </li>
            <li>
              <strong>ab 2028:</strong> E-Rechnung an Geschäftskunden ist Pflicht.
            </li>
          </ul>
          <p>
            Planen Sie den Wechsel rechtzeitig: Ein Rechnungsprogramm, das XRechnung oder ZUGFeRD
            erzeugen kann, sollte bereitstehen, bevor Sie die Grenze erreichen.
          </p>
        </>
      ),
    },
    {
      id: "praxis",
      title: "So richten Kleinunternehmer den Empfang ein",
      body: (
        <>
          <ol>
            <li>
              <strong>Ein Postfach für Rechnungen</strong> festlegen und es Lieferanten mitteilen,
              z. B. <code>rechnung@ihre-firma.de</code>.
            </li>
            <li>
              <strong>XML öffnen können:</strong> Mit einem Viewer sehen Sie Absender, Positionen
              und Betrag wie auf einer normalen Rechnung.
            </li>
            <li>
              <strong>Original aufbewahren:</strong> Die XML-Datei (bzw. das ZUGFeRD-PDF) muss acht
              Jahre unverändert aufbewahrt werden. Ein Ausdruck reicht nicht.
            </li>
            <li>
              <strong>Belegablage:</strong> Für die Buchhaltung können Sie zusätzlich eine lesbare
              PDF speichern – maßgeblich bleibt das Original.
            </li>
          </ol>
        </>
      ),
    },
    {
      id: "freiwillig",
      title: "Lohnt sich eine freiwillige E-Rechnung?",
      body: (
        <>
          <p>
            Oft ja – vor allem, wenn Sie für größere Firmen oder Behörden arbeiten. Größere Kunden
            buchen ab 2027 Rechnungen zunehmend automatisch; eine XRechnung wird schneller geprüft
            und bezahlt. Öffentliche Auftraggeber verlangen ohnehin häufig eine XRechnung mit
            Leitweg-ID.
          </p>
          <p>
            Wichtig: Auch bei einer freiwilligen E-Rechnung gehört der Hinweis auf die
            Kleinunternehmerregelung in die Rechnung. In der E-Rechnung steht er im Feld für den
            Befreiungsgrund der Umsatzsteuer (BT-120).
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Müssen Kleinunternehmer ab 2027 E-Rechnungen ausstellen?",
      a: "Nein. Rechnungen von Kleinunternehmern sind nach § 34a UStDV dauerhaft von der Pflicht zur E-Rechnung ausgenommen – auch ab 2028.",
    },
    {
      q: "Müssen Kleinunternehmer E-Rechnungen empfangen können?",
      a: "Ja, seit dem 1. Januar 2025. Ein E-Mail-Postfach genügt. Sie dürfen eine E-Rechnung nicht ablehnen.",
    },
    {
      q: "Brauche ich als Kleinunternehmer eine Software für E-Rechnungen?",
      a: "Zum Empfangen nicht zwingend: Ein E-Mail-Postfach und ein Viewer zum Lesen der XML-Datei reichen. Zum Ausstellen sind Sie nicht verpflichtet.",
    },
    {
      q: "Wie hoch sind die Kleinunternehmer-Grenzen 2025 und 2026?",
      a: "Höchstens 25.000 € Nettoumsatz im Vorjahr und höchstens 100.000 € im laufenden Kalenderjahr.",
    },
    {
      q: "Darf ich als Kleinunternehmer freiwillig eine XRechnung schicken?",
      a: "Ja. Der Hinweis auf die Steuerbefreiung nach § 19 UStG muss dann in der E-Rechnung enthalten sein.",
    },
    {
      q: "Wie lange muss ich empfangene E-Rechnungen aufbewahren?",
      a: "Acht Jahre (§ 14b UStG), und zwar den strukturierten Teil unverändert in seiner ursprünglichen Form.",
    },
  ],
  sources: [SRC.bmfFaq, SRC.ustdv34a, SRC.ustg19, SRC.bmfKlein, SRC.ustg14b],
  related: [
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-pflicht-2027" } },
      title: "E-Rechnung Pflicht 2027",
      description: "Zeitplan, 800.000-€-Grenze und To-dos.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-empfangen" } },
      title: "E-Rechnung empfangen",
      description: "Postfach, Anzeige, Prüfung und Archiv.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-ausnahmen" } },
      title: "Ausnahmen von der E-Rechnungspflicht",
      description: "Wann eine PDF-Rechnung weiter genügt.",
    },
    {
      href: "/e-rechnung-viewer",
      title: "E-Rechnung kostenlos öffnen",
      description: "XRechnung und ZUGFeRD lesbar anzeigen.",
    },
  ],
  cta: {
    title: "Eine E-Rechnung bekommen?",
    text: "Öffnen Sie XRechnung und ZUGFeRD kostenlos und ohne Upload – ideal für Kleinunternehmer.",
    label: "Kostenlos öffnen",
    href: "/e-rechnung-viewer",
  },
};
