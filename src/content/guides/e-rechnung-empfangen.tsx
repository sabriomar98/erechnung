import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const eEmpfangen: Guide = {
  slug: "e-rechnung-empfangen",
  keyword: "e rechnung empfangen",
  title: "E-Rechnung empfangen: Pflicht, Postfach & Archiv (2026)",
  description:
    "E-Rechnung empfangen: Seit 2025 Pflicht für alle Unternehmen. Was Sie brauchen (E-Mail genügt), wie Sie XML lesen, prüfen und 8 Jahre richtig aufbewahren.",
  h1: "E-Rechnung empfangen: Was Unternehmen seit 2025 brauchen",
  summary:
    "Seit dem 1. Januar 2025 müssen alle inländischen Unternehmen E-Rechnungen empfangen können. Dafür genügt ein E-Mail-Postfach; zum Lesen der XML-Datei brauchen Sie einen Viewer, und aufbewahren müssen Sie das Original acht Jahre.",
  lead: (
    <p>
      <strong>
        Seit dem 1. Januar 2025 müssen alle inländischen Unternehmen E-Rechnungen empfangen können.
        Dafür genügt ein E-Mail-Postfach.
      </strong>{" "}
      Um die XML-Datei zu lesen, brauchen Sie einen Viewer – und das Original müssen Sie acht Jahre
      unverändert aufbewahren.
    </p>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      Die Empfangspflicht gilt für <strong>alle</strong> Unternehmen – auch Kleinunternehmer,
      Vermieter und Vereine im unternehmerischen Bereich.
    </>,
    <>
      Sie dürfen eine E-Rechnung nicht ablehnen. Ein <strong>E-Mail-Postfach genügt</strong> als
      Empfangsweg.
    </>,
    <>
      Zum Lesen: kostenloser Viewer (z. B. dieser hier oder der ELSTER-Viewer der Finanzverwaltung).
    </>,
    <>
      Aufbewahrung: <strong>8 Jahre</strong>, der XML-Teil unversehrt in der ursprünglichen Form (§
      14b UStG).
    </>,
    <>
      Prüfen Sie Pflichtangaben wie bisher – bei Fehlern können Sie eine berichtigte Rechnung
      verlangen.
    </>,
  ],
  sections: [
    {
      id: "wer-muss",
      title: "Wer muss E-Rechnungen empfangen können?",
      body: (
        <>
          <p>
            Jedes inländische Unternehmen – unabhängig von Größe und Umsatz. Das schließt auch
            Kleinunternehmer, Freiberufler und Unternehmer mit nur steuerfreien Umsätzen ein (etwa
            Vermieter oder Ärzte). Vereine müssen E-Rechnungen empfangen können, soweit sie
            unternehmerisch tätig sind.
          </p>
          <p>
            Anders als beim Ausstellen gibt es beim Empfang <strong>keine Übergangsfrist</strong>:
            Die Pflicht gilt seit dem 1. Januar 2025.
          </p>
        </>
      ),
    },
    {
      id: "was-brauche-ich",
      title: "Was brauche ich, um E-Rechnungen zu empfangen?",
      body: (
        <>
          <DataTable
            caption="Minimalausstattung für den Empfang"
            head={["Baustein", "Minimal", "Komfortabel"]}
            rows={[
              ["Empfangsweg", "E-Mail-Postfach", "eigenes Rechnungspostfach, Portal oder Peppol"],
              [
                "Anzeige",
                "kostenloser Viewer im Browser",
                "Buchhaltungssoftware mit E-Rechnungsimport",
              ],
              ["Prüfung", "Sichtprüfung der Pflichtangaben", "automatische Validierung"],
              ["Archiv", "unveränderte Ablage für 8 Jahre", "GoBD-konformes Archivsystem"],
            ]}
          />
          <p>
            Für den Anfang reicht die linke Spalte. Wichtig ist, dass die Rechnungen an einer Stelle
            ankommen und niemand die Original-Datei verändert.
          </p>
        </>
      ),
    },
    {
      id: "oeffnen",
      title: "Wie öffne ich eine empfangene E-Rechnung?",
      body: (
        <>
          <p>
            Eine XRechnung ist eine XML-Datei; öffnen Sie sie im Texteditor, sehen Sie nur Code. So
            machen Sie sie lesbar:
          </p>
          <ol>
            <li>
              Speichern Sie den Anhang aus der E-Mail (<code>.xml</code> oder <code>.pdf</code>).
            </li>
            <li>
              Öffnen Sie den <NextLink href="/e-rechnung-viewer">E-Rechnung Viewer</NextLink> und
              ziehen Sie die Datei hinein.
            </li>
            <li>Lesen Sie Absender, Positionen, Steuern, Fälligkeit und Bankverbindung.</li>
            <li>Speichern Sie bei Bedarf eine lesbare PDF-Kopie oder drucken Sie die Rechnung.</li>
          </ol>
          <Callout type="info" title="Ihre Daten bleiben bei Ihnen">
            <p>
              Unser Viewer verarbeitet die Datei ausschließlich in Ihrem Browser – sie wird nicht
              hochgeladen. Alternativ bietet die Finanzverwaltung einen Viewer auf ELSTER an.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "pruefen",
      title: "Was muss ich bei einer E-Rechnung prüfen?",
      body: (
        <>
          <p>
            Wie bei jeder Rechnung prüfen Sie, ob die Leistung erbracht wurde und die
            umsatzsteuerlichen Pflichtangaben stimmen: Name und Anschrift beider Parteien,
            Steuernummer oder USt-IdNr., Rechnungsnummer, Datum, Leistung, Leistungszeitpunkt,
            Entgelt, Steuersatz und Steuerbetrag.
          </p>
          <p>
            Neu ist: Diese Angaben müssen im <strong>strukturierten Teil</strong> stehen. Bei
            ZUGFeRD-Rechnungen gilt im Zweifel das XML, nicht das PDF-Bild. Prüfen Sie daher den
            XML-Inhalt mit einem Viewer.
          </p>
          <p>
            Fehlt etwas oder ist ein Betrag falsch, bitten Sie den Lieferanten um eine{" "}
            <strong>berichtigte E-Rechnung</strong>. Das ist auch für Ihren Vorsteuerabzug wichtig.
          </p>
        </>
      ),
    },
    {
      id: "vorsteuer",
      title: "Bekomme ich die Vorsteuer auch aus einer PDF-Rechnung?",
      body: (
        <>
          <p>
            Bis Ende 2026 (bzw. Ende 2027 bei kleineren Lieferanten) sind PDF-Rechnungen noch
            ordnungsgemäß. Ist Ihr Lieferant aber zur E-Rechnung verpflichtet und schickt trotzdem
            eine PDF, ist das keine ordnungsmäßige Rechnung.
          </p>
          <p>
            Das BMF nennt zwei Wege: Der Lieferant stellt nachträglich eine E-Rechnung als
            Berichtigung aus (mit eindeutigem Bezug auf die ursprüngliche Rechnung) – oder der
            Vorsteuerabzug kann unter strengen Voraussetzungen aufgrund der vollständigen Angaben in
            der sonstigen Rechnung möglich sein. Sicherer ist die Berichtigung.
          </p>
        </>
      ),
    },
    {
      id: "archivieren",
      title: "Wie archiviere ich E-Rechnungen richtig (GoBD)?",
      body: (
        <>
          <ul>
            <li>
              <strong>Dauer:</strong> 8 Jahre für ein- und ausgehende Rechnungen (§ 14b UStG).
            </li>
            <li>
              <strong>Form:</strong> Mindestens der strukturierte Teil muss unversehrt in seiner
              ursprünglichen Form vorliegen – also die originale XML-Datei bzw. das ZUGFeRD-PDF.
            </li>
            <li>
              <strong>Ausdruck reicht nicht:</strong> Eine ausgedruckte oder als PDF gespeicherte
              Ansicht ersetzt das Original nicht.
            </li>
            <li>
              <strong>GoBD:</strong> Laut BMF liegt allein wegen einer Speicherung außerhalb eines
              GoBD-konformen Systems für die Umsatzsteuer regelmäßig kein Verstoß vor. Ergänzende
              Hinweise enthält das BMF-Schreiben vom 28. Juli 2025; im Zweifel fragen Sie Ihre
              Steuerberatung.
            </li>
          </ul>
          <Callout type="tip" title="Praxis-Tipp">
            <p>
              Legen Sie pro Jahr einen Ordner an und speichern Sie jede E-Rechnung unter einem
              eindeutigen Namen, z. B. <code>2026-11-16_Lieferant_RE-0042.xml</code>. Bearbeiten Sie
              die Datei nie.
            </p>
          </Callout>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Muss ich E-Rechnungen empfangen können?",
      a: "Ja. Seit dem 1. Januar 2025 müssen alle inländischen Unternehmen E-Rechnungen empfangen können, ohne Übergangsfrist.",
    },
    {
      q: "Reicht ein E-Mail-Postfach für den Empfang?",
      a: "Ja, laut BMF genügt ein E-Mail-Postfach.",
    },
    {
      q: "Darf ich eine E-Rechnung ablehnen?",
      a: "Nein. Unternehmen müssen E-Rechnungen entgegennehmen können; eine Ablehnung ist nicht vorgesehen.",
    },
    {
      q: "Wie öffne ich eine XRechnung kostenlos?",
      a: "Mit einem E-Rechnung Viewer im Browser, z. B. diesem hier (ohne Upload) oder dem ELSTER-Viewer der Finanzverwaltung.",
    },
    {
      q: "Wie lange muss ich E-Rechnungen aufbewahren?",
      a: "Acht Jahre, und zwar das Original mit unverändertem strukturiertem Teil (§ 14b UStG).",
    },
    {
      q: "Reicht es, die E-Rechnung auszudrucken?",
      a: "Nein. Ein Ausdruck oder eine PDF-Ansicht ersetzt die Original-Datei nicht.",
    },
    {
      q: "Was tue ich, wenn eine E-Rechnung fehlerhaft ist?",
      a: "Bitten Sie den Lieferanten um eine berichtigte E-Rechnung mit Bezug auf die ursprüngliche Rechnung.",
    },
  ],
  sources: [SRC.bmfFaq, SRC.ustg14b, SRC.elster, SRC.bmf2025],
  related: [
    {
      href: "/e-rechnung-viewer",
      title: "E-Rechnung kostenlos öffnen",
      description: "XML und ZUGFeRD im Browser anzeigen.",
    },
    {
      href: "/xrechnung-oeffnen",
      title: "XRechnung öffnen",
      description: "Schritt für Schritt – auch auf dem Mac.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-kleinunternehmer" } },
      title: "E-Rechnung für Kleinunternehmer",
      description: "Empfangen ja, ausstellen nein.",
    },
    {
      href: "/fehlercodes",
      title: "XRechnung Fehlercodes",
      description: "Was BR-DE-15 & Co. bedeuten.",
    },
  ],
  cta: {
    title: "E-Rechnung im Postfach? Jetzt lesbar machen.",
    text: "Ziehen Sie die XML- oder PDF-Datei in den Viewer. Kostenlos, ohne Anmeldung, ohne Upload.",
    label: "E-Rechnung öffnen",
    href: "/e-rechnung-viewer",
  },
};
