import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const ePflicht2027: Guide = {
  slug: "e-rechnung-pflicht-2027",
  keyword: "e rechnung pflicht 2027",
  title: "E-Rechnung Pflicht 2027: Wer muss ab wann? (Stand 2026)",
  description:
    "E-Rechnungspflicht 2027: Ab 1.1.2027 müssen Unternehmen über 800.000 € Vorjahresumsatz E-Rechnungen ausstellen, ab 2028 alle. Fristen, Beispiele, To-dos.",
  h1: "E-Rechnung Pflicht 2027: Wer muss ab wann E-Rechnungen ausstellen?",
  summary:
    "Ab dem 1. Januar 2027 müssen inländische Unternehmen mit mehr als 800.000 € Gesamtumsatz im Vorjahr ihren Geschäftskunden E-Rechnungen ausstellen. Ab dem 1. Januar 2028 gilt die Pflicht für alle Unternehmen im B2B-Geschäft.",
  lead: (
    <>
      <p>
        <strong>
          Ab dem 1. Januar 2027 müssen inländische Unternehmen mit mehr als 800.000 € Gesamtumsatz
          im Vorjahr ihren Geschäftskunden E-Rechnungen ausstellen. Ab dem 1. Januar 2028 gilt die
          E-Rechnungspflicht für alle Unternehmen im B2B-Geschäft.
        </strong>{" "}
        Empfangen können müssen E-Rechnungen schon seit dem 1. Januar 2025 alle Unternehmen – auch
        Kleinunternehmer.
      </p>
    </>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      <strong>Seit 1.1.2025:</strong> Alle Unternehmen müssen E-Rechnungen empfangen können. Ein
      E-Mail-Postfach genügt.
    </>,
    <>
      <strong>Ab 1.1.2027:</strong> Ausstellungspflicht für Unternehmen mit mehr als 800.000 €
      Gesamtumsatz im Vorjahr (also im Jahr 2026).
    </>,
    <>
      <strong>Ab 1.1.2028:</strong> Ausstellungspflicht für alle übrigen Unternehmen; auch
      EDI-Verfahren ohne EN-16931-Konformität laufen dann aus.
    </>,
    <>
      Eine PDF-Rechnung ist <strong>keine</strong> E-Rechnung. Zulässig sind Formate nach EN 16931,
      vor allem XRechnung und ZUGFeRD (ab 2.0.1, ohne MINIMUM und BASIC-WL).
    </>,
    <>
      Ausnahmen gibt es u. a. für Kleinunternehmer, Kleinbetragsrechnungen bis 250 € brutto,
      Fahrausweise und Rechnungen an Privatkunden.
    </>,
  ],
  sections: [
    {
      id: "zeitplan",
      title: "Ab wann gilt die E-Rechnungspflicht?",
      body: (
        <>
          <p>
            Die Pflicht wurde mit dem Wachstumschancengesetz eingeführt und gilt seit dem 1. Januar
            2025 für Umsätze zwischen inländischen Unternehmern. Für das <em>Ausstellen</em> gibt es
            Übergangsfristen, für das <em>Empfangen</em> nicht.
          </p>
          <DataTable
            caption="Zeitplan der E-Rechnungspflicht"
            head={["Zeitraum", "Empfang", "Ausstellung"]}
            rows={[
              [
                "1.1.2025 – 31.12.2026",
                "Pflicht für alle Unternehmen",
                "Papier immer erlaubt; PDF u. ä. nur mit Zustimmung des Empfängers",
              ],
              [
                "1.1.2027 – 31.12.2027",
                "Pflicht für alle Unternehmen",
                "E-Rechnung Pflicht bei Vorjahresumsatz > 800.000 €; darunter weiter Papier/PDF möglich; EDI bis Ende 2027",
              ],
              [
                "ab 1.1.2028",
                "Pflicht für alle Unternehmen",
                "E-Rechnung Pflicht für alle (mit Ausnahmen)",
              ],
            ]}
          />
          <Callout type="info" title="Keine Verschiebung beschlossen">
            <p>
              Handwerksverbände hatten gefordert, die Stufe 2027 um ein Jahr zu verschieben.
              Beschlossen wurde das nicht: Stand November 2026 bleibt es beim 1. Januar 2027.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "800000-euro",
      title: "Was bedeutet die 800.000-Euro-Grenze?",
      body: (
        <>
          <p>
            Maßgeblich ist der <strong>Gesamtumsatz des Vorjahres</strong> des Rechnungsausstellers.
            Für das Jahr 2027 zählt also Ihr Umsatz aus 2026. Liegt er über 800.000 €, müssen Sie ab
            dem 1. Januar 2027 E-Rechnungen an inländische Geschäftskunden ausstellen.
          </p>
          <p>Zwei Beispiele:</p>
          <DataTable
            caption="Beispiele zur 800.000-Euro-Grenze"
            head={["Betrieb", "Umsatz 2026", "Pflicht zur E-Rechnung ab"]}
            rows={[
              ["Elektrobetrieb mit 8 Mitarbeitenden", "1.150.000 €", "1. Januar 2027"],
              [
                "Grafikdesignerin, selbstständig",
                "120.000 €",
                "1. Januar 2028 (bis dahin PDF/Papier möglich)",
              ],
            ]}
          />
          <p>
            Als Rechnungsempfänger wissen Sie meist nicht, ob Ihr Lieferant unter der Grenze liegt.
            Erhalten Sie 2027 eine PDF-Rechnung, fragen Sie im Zweifel nach, ob die Übergangsregel
            für ihn gilt, und dokumentieren Sie die Antwort.
          </p>
        </>
      ),
    },
    {
      id: "wer-betroffen",
      title: "Für wen gilt die E-Rechnungspflicht?",
      body: (
        <>
          <p>
            Die Pflicht betrifft Rechnungen zwischen <strong>inländischen Unternehmern</strong>{" "}
            (B2B). Inländisch ist ein Unternehmen mit Sitz, Geschäftsleitung oder einer beteiligten
            Betriebsstätte in Deutschland.
          </p>
          <ul>
            <li>Gewerbetreibende, Handwerksbetriebe, GmbHs, Freiberufler und Selbstständige.</li>
            <li>
              Vereine, soweit sie unternehmerisch tätig sind – für diesen Bereich gelten die
              allgemeinen Regeln.
            </li>
            <li>
              Auch Unternehmer mit ausschließlich steuerfreien Umsätzen (z. B. Vermieter, Ärzte)
              müssen E-Rechnungen <em>empfangen</em> können.
            </li>
          </ul>
          <p>
            Nicht betroffen sind Rechnungen an Privatkunden (B2C). Für diese bleibt die Rechnung aus
            umsatzsteuerlicher Sicht wie bisher.
          </p>
        </>
      ),
    },
    {
      id: "was-ist-e-rechnung",
      title: "Was zählt als E-Rechnung – und was nicht?",
      body: (
        <>
          <p>
            Eine E-Rechnung ist eine Rechnung in einem{" "}
            <strong>strukturierten elektronischen Format</strong>, das der europäischen Norm EN
            16931 entspricht und eine automatische Verarbeitung ermöglicht. Alle umsatzsteuerlichen
            Pflichtangaben müssen im strukturierten Teil (XML) stehen.
          </p>
          <DataTable
            caption="Formate im Vergleich"
            head={["Format", "E-Rechnung?", "Hinweis"]}
            rows={[
              [
                "XRechnung (UBL oder CII)",
                "Ja",
                "Reine XML-Datei, Standard der öffentlichen Verwaltung",
              ],
              [
                "ZUGFeRD / Factur-X ab 2.0.1",
                "Ja",
                "PDF mit eingebetteter XML; außer Profile MINIMUM und BASIC-WL",
              ],
              [
                "EDI (z. B. EDIFACT)",
                "Ja, wenn EN-16931-konform",
                "Sonst nur bis Ende 2027 zulässig",
              ],
              ["PDF per E-Mail", "Nein", "„Sonstige Rechnung“"],
              ["Papierrechnung", "Nein", "„Sonstige Rechnung“"],
            ]}
          />
          <p>
            Bei hybriden Formaten wie ZUGFeRD sind seit 2025 die Daten des{" "}
            <strong>XML-Teils maßgebend</strong>, wenn sie vom lesbaren PDF-Teil abweichen.
          </p>
        </>
      ),
    },
    {
      id: "folgen",
      title: "Was passiert, wenn ich keine E-Rechnung ausstelle?",
      body: (
        <>
          <p>
            Ein Bußgeld droht nach Auffassung der Finanzverwaltung derzeit nicht: Nach dem aktuellen
            Wortlaut von § 26a UStG ist das Nicht-Ausstellen einer E-Rechnung keine
            Ordnungswidrigkeit.
          </p>
          <p>Die Folgen sind trotzdem spürbar:</p>
          <ul>
            <li>
              <strong>Vorsteuerabzug Ihres Kunden:</strong> Eine sonstige Rechnung statt einer
              geschuldeten E-Rechnung ist keine ordnungsmäßige Rechnung. Ihr Kunde kann eine
              berichtigte E-Rechnung verlangen.
            </li>
            <li>
              <strong>Zivilrechtlicher Anspruch:</strong> Der Leistungsempfänger hat einen Anspruch
              auf eine E-Rechnung.
            </li>
            <li>
              <strong>Zahlungsverzug:</strong> Viele Unternehmen buchen ab 2027 nur noch
              E-Rechnungen automatisch – PDF-Rechnungen bleiben liegen.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "ausnahmen",
      title: "Welche Ausnahmen gibt es?",
      body: (
        <>
          <p>
            Auch wenn eine Rechnung ausgestellt werden muss, darf sie in diesen Fällen eine sonstige
            Rechnung sein:
          </p>
          <ul>
            <li>Kleinbetragsrechnungen bis 250 € brutto (§ 33 UStDV),</li>
            <li>Fahrausweise, die als Rechnung gelten (§ 34 UStDV),</li>
            <li>Leistungen von Kleinunternehmern (§ 34a UStDV),</li>
            <li>Leistungen an juristische Personen, die keine Unternehmer sind,</li>
            <li>bestimmte Leistungen an Privatpersonen im Zusammenhang mit einem Grundstück.</li>
          </ul>
          <p>
            Details und Grenzfälle erklären wir im Ratgeber{" "}
            <NextLink href="/ratgeber/e-rechnung-ausnahmen">
              Ausnahmen von der E-Rechnungspflicht
            </NextLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "pflichtangaben",
      title: "Welche Angaben muss eine E-Rechnung enthalten?",
      body: (
        <>
          <p>
            Die inhaltlichen Pflichtangaben ändern sich durch die E-Rechnung nicht – sie stehen
            weiterhin in § 14 Abs. 4 UStG. Neu ist, dass sie als{" "}
            <strong>strukturierte Daten</strong> vorliegen müssen:
          </p>
          <ul>
            <li>
              vollständiger Name und Anschrift des leistenden Unternehmers und des
              Leistungsempfängers,
            </li>
            <li>Steuernummer oder Umsatzsteuer-Identifikationsnummer des Ausstellers,</li>
            <li>Ausstellungsdatum und eine fortlaufende, einmalige Rechnungsnummer,</li>
            <li>Menge und Art der Lieferung bzw. Umfang und Art der Leistung,</li>
            <li>Zeitpunkt der Lieferung oder Leistung,</li>
            <li>
              das Entgelt aufgeschlüsselt nach Steuersätzen und eine im Voraus vereinbarte Minderung
              (z. B. Skonto),
            </li>
            <li>
              der anzuwendende Steuersatz und der Steuerbetrag – oder der Hinweis auf eine
              Steuerbefreiung.
            </li>
          </ul>
          <p>
            Eine Zuordnungstabelle von KoSIT und FeRD zeigt, in welchen Datenfeldern der E-Rechnung
            diese Angaben stehen. Die Finanzverwaltung empfiehlt, sie der E-Rechnung zugrunde zu
            legen.
          </p>
        </>
      ),
    },
    {
      id: "branchen",
      title: "Was bedeutet die E-Rechnung für Handwerk, Freiberufler und Vereine?",
      body: (
        <>
          <DataTable
            caption="Betroffenheit nach Tätigkeit"
            head={["Tätigkeit", "Empfangen", "Ausstellen"]}
            rows={[
              [
                "Handwerksbetrieb (B2B-Aufträge)",
                "seit 1.1.2025",
                "ab 2027 bei > 800.000 € Vorjahresumsatz, sonst ab 2028",
              ],
              [
                "Handwerksbetrieb (nur Privatkunden)",
                "seit 1.1.2025",
                "keine E-Rechnungspflicht (B2C)",
              ],
              [
                "Freiberufler (z. B. Beratung, Design)",
                "seit 1.1.2025",
                "ab 2027 bzw. 2028 für Rechnungen an Unternehmen",
              ],
              [
                "Arzt (steuerfreie Heilbehandlungen)",
                "seit 1.1.2025",
                "keine Pflicht, wenn die Rechnung umsatzsteuerlich freiwillig ist",
              ],
              [
                "Verein (unternehmerischer Bereich)",
                "seit 1.1.2025",
                "wie Unternehmen; nichtunternehmerischer Bereich ausgenommen",
              ],
              ["Kleinunternehmer (§ 19 UStG)", "seit 1.1.2025", "keine Pflicht (§ 34a UStDV)"],
            ]}
          />
          <p>
            Wer Privat- und Geschäftskunden bedient, braucht für beide Kundengruppen eine Lösung:
            E-Rechnung für Unternehmen, normale Rechnung für Verbraucher.
          </p>
        </>
      ),
    },
    {
      id: "to-dos",
      title: "Was sollten Unternehmen jetzt tun?",
      body: (
        <>
          <ol>
            <li>
              <strong>Umsatz 2026 prüfen:</strong> Liegt er über 800.000 €, beginnt Ihre Pflicht am
              1. Januar 2027.
            </li>
            <li>
              <strong>Rechnungsprogramm klären:</strong> Kann es XRechnung oder ZUGFeRD (EN 16931)
              erzeugen? Wenn nicht: Update, neues Programm oder ein kostenloser Generator.
            </li>
            <li>
              <strong>Stammdaten vervollständigen:</strong> USt-IdNr., Kontaktdaten, IBAN und die
              Referenzen Ihrer Kunden (z. B. Leitweg-ID bei Behörden).
            </li>
            <li>
              <strong>Empfang organisieren:</strong> Ein festes Postfach für Rechnungen, eine
              Ansicht für XML-Dateien und eine Ablage für acht Jahre.
            </li>
            <li>
              <strong>Testen:</strong> Eine Probe-Rechnung an einen Stammkunden schicken und prüfen,
              ob sie dort korrekt verarbeitet wird.
            </li>
          </ol>
          <Callout type="tip" title="Dauerrechnungen">
            <p>
              Für Dauerrechnungen wie Mietverträge, die vor 2027 als sonstige Rechnung erteilt
              wurden, muss laut ZDH keine zusätzliche E-Rechnung ausgestellt werden, solange sich
              die Angaben nicht ändern.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "empfang",
      title: "Muss ich E-Rechnungen jetzt schon empfangen können?",
      body: (
        <>
          <p>
            Ja. Seit dem 1. Januar 2025 müssen alle inländischen Unternehmen E-Rechnungen
            entgegennehmen können. Dafür reicht ein E-Mail-Postfach. Um die XML-Datei lesen zu
            können, brauchen Sie eine Anzeige – etwa unseren{" "}
            <NextLink href="/e-rechnung-viewer">kostenlosen E-Rechnung Viewer</NextLink> oder den
            Viewer der Finanzverwaltung auf ELSTER.
          </p>
          <p>
            Wie Sie den Empfang Schritt für Schritt organisieren, lesen Sie im Ratgeber{" "}
            <NextLink href="/ratgeber/e-rechnung-empfangen">E-Rechnung empfangen</NextLink>.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Ab wann ist die E-Rechnung Pflicht?",
      a: "Empfangen müssen alle Unternehmen E-Rechnungen seit dem 1. Januar 2025. Ausstellen müssen Unternehmen mit mehr als 800.000 € Vorjahresumsatz ab dem 1. Januar 2027, alle übrigen ab dem 1. Januar 2028.",
    },
    {
      q: "Welcher Umsatz zählt für die 800.000-Euro-Grenze?",
      a: "Der Gesamtumsatz des Rechnungsausstellers im Vorjahr. Für 2027 ist also der Umsatz des Jahres 2026 entscheidend.",
    },
    {
      q: "Ist die E-Rechnungspflicht auf 2028 verschoben worden?",
      a: "Nein. Eine Verschiebung wurde gefordert, aber nicht beschlossen. Stand November 2026 gilt die Stufe zum 1. Januar 2027 unverändert.",
    },
    {
      q: "Gibt es ein Bußgeld, wenn ich keine E-Rechnung ausstelle?",
      a: "Nach Auffassung des BMF ist es nach dem aktuellen Wortlaut von § 26a UStG keine Ordnungswidrigkeit. Ihr Kunde hat aber einen zivilrechtlichen Anspruch auf eine E-Rechnung, und sein Vorsteuerabzug kann gefährdet sein.",
    },
    {
      q: "Gilt die E-Rechnungspflicht auch für Rechnungen an Privatkunden?",
      a: "Nein. Die Pflicht betrifft nur Umsätze zwischen inländischen Unternehmern (B2B). Rechnungen an Endverbraucher sind ausgenommen.",
    },
    {
      q: "Reicht eine PDF-Rechnung per E-Mail ab 2027?",
      a: "Nur noch für Unternehmen bis 800.000 € Vorjahresumsatz und nur bis Ende 2027 – und nur, wenn der Empfänger zustimmt. Eine PDF-Datei ist keine E-Rechnung.",
    },
    {
      q: "Welches Format muss ich verwenden?",
      a: "Ein Format nach EN 16931, in Deutschland meist XRechnung oder ZUGFeRD ab Version 2.0.1 (ohne die Profile MINIMUM und BASIC-WL). Welches Sie wählen, stimmen Sie am besten mit Ihren Kunden ab.",
    },
    {
      q: "Müssen auch Kleinunternehmer ab 2027 E-Rechnungen schreiben?",
      a: "Nein. Leistungen von Kleinunternehmern (§ 19 UStG) sind vom Ausstellen ausgenommen. Empfangen müssen Kleinunternehmer E-Rechnungen aber können.",
    },
  ],
  sources: [
    SRC.bmfFaq,
    SRC.bmf2024,
    SRC.bmf2025,
    SRC.ustg14,
    SRC.ustg27,
    SRC.ustdv33,
    SRC.dhz2027,
    SRC.zdh,
  ],
  related: [
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-kleinunternehmer" } },
      title: "E-Rechnung für Kleinunternehmer",
      description: "Was gilt bei § 19 UStG – und was nicht?",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "ist-pdf-eine-e-rechnung" } },
      title: "Ist eine PDF eine E-Rechnung?",
      description: "Der Unterschied zwischen PDF, ZUGFeRD und XRechnung.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-ausnahmen" } },
      title: "Ausnahmen von der E-Rechnungspflicht",
      description: "Kleinbeträge, Fahrausweise, Vereine, Privatkunden.",
    },
    {
      href: "/e-rechnung-viewer",
      title: "E-Rechnung kostenlos öffnen",
      description: "XML und ZUGFeRD lesbar anzeigen – ohne Upload.",
    },
  ],
  cta: {
    title: "E-Rechnung erhalten? Jetzt kostenlos öffnen.",
    text: "Unser Viewer zeigt XRechnung und ZUGFeRD als lesbare Rechnung – direkt im Browser, ohne Upload.",
    label: "E-Rechnung öffnen",
    href: "/e-rechnung-viewer",
  },
};
