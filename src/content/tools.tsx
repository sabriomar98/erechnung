import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "@/content/guides/sources";
import type { Guide } from "@/content/guides/types";

/** Tool landing pages reuse the Guide shape (content below the embedded viewer). */
export type ToolPage = Omit<Guide, "takeaways" | "cta"> & {
  route:
    | "/xrechnung-oeffnen"
    | "/zugferd-oeffnen"
    | "/xrechnung-in-pdf-umwandeln"
    | "/xrechnung-validator";
};

export const TOOL_PAGES: ToolPage[] = [
  {
    route: "/xrechnung-oeffnen",
    slug: "xrechnung-oeffnen",
    keyword: "xrechnung öffnen",
    title: "XRechnung öffnen: kostenlos & ohne Upload (UBL/CII)",
    description:
      "XRechnung öffnen und lesbar anzeigen: XML-Datei in den Viewer ziehen, Rechnung ansehen, als PDF speichern oder drucken. Kostenlos, ohne Anmeldung, ohne Upload.",
    h1: "XRechnung öffnen: XML-Rechnung kostenlos lesbar anzeigen",
    summary:
      "Eine XRechnung öffnen Sie mit einem Viewer: Ziehen Sie die XML-Datei in das Feld, und die Rechnung erscheint lesbar – direkt im Browser, ohne Upload.",
    lead: (
      <p>
        <strong>
          Eine XRechnung öffnen Sie mit einem Viewer: Ziehen Sie die XML-Datei in das Feld oben, und
          die Rechnung erscheint lesbar – direkt im Browser, ohne Upload.
        </strong>{" "}
        Im Texteditor sehen Sie dagegen nur Code. Der Viewer unterstützt UBL und CII und speichert
        die Rechnung auf Wunsch als PDF.
      </p>
    ),
    published: "2026-11-21",
    updated: "2026-11-21",
    sections: [
      {
        id: "anleitung",
        title: "Wie öffne ich eine XRechnung? In 4 Schritten",
        body: (
          <ol>
            <li>Speichern Sie die XML-Datei aus der E-Mail auf Ihrem Rechner.</li>
            <li>Ziehen Sie die Datei in das Feld oben – oder klicken Sie auf „Datei auswählen“.</li>
            <li>
              Der Viewer erkennt Format (UBL oder CII) und Version automatisch und zeigt die
              Rechnung an.
            </li>
            <li>Speichern Sie bei Bedarf eine lesbare PDF-Kopie oder drucken Sie die Rechnung.</li>
          </ol>
        ),
      },
      {
        id: "angezeigt",
        title: "Was zeigt der Viewer an?",
        body: (
          <DataTable
            caption="Angezeigte Angaben"
            head={["Bereich", "Inhalt"]}
            rows={[
              ["Kopf", "Rechnungsart, -nummer, -datum, Fälligkeit, Leistungszeitraum"],
              [
                "Parteien",
                "Rechnungssteller und -empfänger inkl. USt-IdNr., Kontakt, elektronische Adresse",
              ],
              ["Referenzen", "Käuferreferenz bzw. Leitweg-ID, Bestell- und Vertragsnummer"],
              ["Positionen", "Menge, Einheit, Einzelpreis, Steuersatz, Nettobetrag"],
              ["Steuern und Summen", "Umsatzsteuer je Satz, Netto, Brutto, Zahlbetrag"],
              ["Zahlung", "Zahlungsart, IBAN, BIC, Verwendungszweck, Zahlungsbedingungen"],
            ]}
          />
        ),
      },
      {
        id: "formate",
        title: "Welche Formate werden unterstützt?",
        body: (
          <DataTable
            caption="Unterstützte Formate"
            head={["Format", "Syntax", "Unterstützt"]}
            rows={[
              ["XRechnung 2.x / 3.x", "UBL Invoice, UBL CreditNote, CII", "Ja"],
              ["EN 16931 (allgemein)", "UBL, CII", "Ja"],
              ["Peppol BIS Billing 3.0", "UBL", "Ja"],
              ["ZUGFeRD / Factur-X", "PDF mit eingebettetem CII", "Ja – siehe ZUGFeRD öffnen"],
            ]}
          />
        ),
      },
      {
        id: "mac-outlook",
        title: "XRechnung öffnen auf Mac, Windows und in Outlook",
        body: (
          <>
            <p>
              Der Viewer läuft in jedem aktuellen Browser und braucht keine Installation – auf Mac,
              Windows und Linux gleich. Aus <strong>Outlook</strong> speichern Sie den XML-Anhang
              (Rechtsklick → „Speichern unter“) und ziehen ihn in das Feld. Auch aus{" "}
              <strong>DATEV</strong> oder anderen Programmen exportierte XML-Dateien können Sie so
              ansehen.
            </p>
          </>
        ),
      },
      {
        id: "elster",
        title: "Gibt es einen amtlichen Viewer?",
        body: (
          <p>
            Ja: Die Finanzverwaltung bietet über ELSTER einen eigenen E-Rechnungsviewer an. Unser
            Viewer ist eine Alternative ohne Anmeldung, die die Datei ausschließlich in Ihrem
            Browser verarbeitet.
          </p>
        ),
      },
      {
        id: "fehler",
        title: "Was tun, wenn die XRechnung nicht geöffnet wird?",
        body: (
          <>
            <ul>
              <li>
                <strong>„Keine E-Rechnung“:</strong> Die XML-Datei ist weder UBL noch CII –
                möglicherweise ein anderes Dokument.
              </li>
              <li>
                <strong>„Beschädigt“:</strong> Die Datei wurde unvollständig gespeichert oder per
                E-Mail verändert. Bitten Sie den Absender, sie erneut zu senden.
              </li>
              <li>
                <strong>PDF statt XML:</strong> Dann ist es vielleicht ZUGFeRD oder nur eine normale
                PDF – der Viewer meldet es.
              </li>
            </ul>
            <Callout type="info" title="Fehlermeldungen beim Prüfen">
              <p>
                Meldet ein Prüfprogramm Codes wie BR-DE-15, finden Sie die Erklärung im{" "}
                <NextLink href="/fehlercodes">Verzeichnis der XRechnung-Fehlercodes</NextLink>.
                Häufig sind <NextLink href="/fehlercodes/br-co-13">BR-CO-13</NextLink> (Nettosumme
                stimmt nicht), <NextLink href="/fehlercodes/br-co-17">BR-CO-17</NextLink>{" "}
                (Steuerbetrag falsch) und <NextLink href="/fehlercodes/br-co-04">BR-CO-04</NextLink>{" "}
                (Steuerkategorie fehlt).
              </p>
            </Callout>
          </>
        ),
      },
    ],
    faq: [
      {
        q: "Wie öffne ich eine XRechnung?",
        a: "Mit einem Viewer: XML-Datei in das Feld ziehen, fertig. Im Texteditor sehen Sie nur Code.",
      },
      {
        q: "Kann ich eine XRechnung kostenlos öffnen?",
        a: "Ja. Der Viewer ist kostenlos, ohne Anmeldung und ohne Upload.",
      },
      {
        q: "Wird meine XRechnung hochgeladen?",
        a: "Nein. Die Datei wird ausschließlich in Ihrem Browser verarbeitet.",
      },
      {
        q: "Wie öffne ich eine XRechnung auf dem Mac?",
        a: "Genauso wie unter Windows: im Browser, ohne Installation.",
      },
      {
        q: "Wie öffne ich eine XRechnung aus Outlook?",
        a: "Anhang speichern (Rechtsklick → Speichern unter) und in den Viewer ziehen.",
      },
      {
        q: "Kann ich eine XRechnung als PDF speichern?",
        a: "Ja, mit „Als PDF speichern“. Aufbewahren müssen Sie trotzdem die Original-XML.",
      },
      {
        q: "Was ist der Unterschied zwischen UBL und CII?",
        a: "Zwei XML-Syntaxen für denselben Inhalt nach EN 16931. Der Viewer erkennt beide.",
      },
    ],
    sources: [SRC.bmfFaq, SRC.kositXr, SRC.elster],
    related: [
      {
        href: "/zugferd-oeffnen",
        title: "ZUGFeRD öffnen",
        description: "PDF mit eingebetteter XML anzeigen.",
      },
      {
        href: "/xrechnung-in-pdf-umwandeln",
        title: "XRechnung in PDF umwandeln",
        description: "Lesbare PDF-Kopie speichern.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "xrechnung-vs-zugferd" } },
        title: "XRechnung vs. ZUGFeRD",
        description: "Die Formate im Vergleich.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "leitweg-id" } },
        title: "Leitweg-ID erklärt",
        description: "Aufbau, Beispiel, Fundort.",
      },
      {
        href: "/fehlercodes",
        title: "XRechnung Fehlercodes",
        description: "BR-DE-15 & Co. verständlich erklärt.",
      },
    ],
  },
  {
    route: "/zugferd-oeffnen",
    slug: "zugferd-oeffnen",
    keyword: "zugferd öffnen",
    title: "ZUGFeRD öffnen: PDF & eingebettetes XML kostenlos",
    description:
      "ZUGFeRD-Rechnung öffnen: PDF in den Viewer ziehen und die eingebettete XML-Rechnung lesbar anzeigen. Profil erkennen, kostenlos, ohne Upload.",
    h1: "ZUGFeRD öffnen: PDF und eingebettetes XML ansehen",
    summary:
      "Eine ZUGFeRD-Rechnung öffnen Sie wie ein normales PDF; die eingebettete XML-Rechnung zeigt ein Viewer an: PDF in das Feld ziehen, und Format, Profil und Inhalt erscheinen.",
    lead: (
      <p>
        <strong>
          Eine ZUGFeRD-Rechnung öffnen Sie wie jede PDF-Datei. Die eingebettete XML-Rechnung – der
          rechtlich maßgebliche Teil – zeigt Ihnen der Viewer: PDF in das Feld ziehen, und Format,
          Profil und Inhalt erscheinen.
        </strong>
      </p>
    ),
    published: "2026-11-21",
    updated: "2026-11-21",
    sections: [
      {
        id: "anleitung",
        title: "Wie öffne ich eine ZUGFeRD-Rechnung?",
        body: (
          <ol>
            <li>
              Öffnen Sie das PDF wie gewohnt in Ihrem PDF-Programm – so sehen Sie den lesbaren Teil.
            </li>
            <li>Ziehen Sie dieselbe Datei in den Viewer oben, um den XML-Teil zu lesen.</li>
            <li>Der Viewer zeigt Profil (z. B. EN 16931) und Rechnungsdaten aus dem XML.</li>
            <li>Vergleichen Sie bei Abweichungen: Maßgebend ist der XML-Teil.</li>
          </ol>
        ),
      },
      {
        id: "xml-teil",
        title: "Warum den XML-Teil ansehen?",
        body: (
          <p>
            Bei hybriden Formaten wie ZUGFeRD gilt seit 2025: Weichen PDF-Bild und XML voneinander
            ab, sind die Daten im strukturierten Teil maßgebend. Das Bundesfinanzministerium
            empfiehlt deshalb, den XML-Teil selbst zu visualisieren, statt sich auf das PDF zu
            verlassen.
          </p>
        ),
      },
      {
        id: "profile",
        title: "Welche ZUGFeRD-Profile erkennt der Viewer?",
        body: (
          <>
            <DataTable
              caption="ZUGFeRD-Profile"
              head={["Profil", "E-Rechnung nach UStG?"]}
              rows={[
                ["MINIMUM", "Nein – nicht alle Pflichtangaben im XML"],
                ["BASIC WL", "Nein – ohne Rechnungspositionen"],
                ["BASIC", "Ja"],
                ["EN 16931", "Ja"],
                ["EXTENDED", "Ja"],
                ["XRECHNUNG", "Ja"],
              ]}
            />
            <p>Bei MINIMUM und BASIC-WL blendet der Viewer einen Hinweis ein.</p>
          </>
        ),
      },
      {
        id: "kein-xml",
        title: "Im PDF ist kein XML – was bedeutet das?",
        body: (
          <p>
            Dann ist es nur ein normales PDF und keine E-Rechnung. Der Viewer meldet das mit „Das
            ist nur ein PDF“. Mehr dazu im Ratgeber{" "}
            <NextLink href="/ratgeber/ist-pdf-eine-e-rechnung">
              Ist eine PDF eine E-Rechnung?
            </NextLink>
            .
          </p>
        ),
      },
    ],
    faq: [
      {
        q: "Wie öffne ich eine ZUGFeRD-Rechnung?",
        a: "Wie jedes PDF. Den eingebetteten XML-Teil lesen Sie mit einem Viewer, indem Sie die PDF-Datei hineinziehen.",
      },
      {
        q: "Was ist ZUGFeRD?",
        a: "Ein PDF/A-3 mit eingebetteter XML-Rechnung nach EN 16931, entwickelt vom FeRD.",
      },
      {
        q: "Ist ZUGFeRD dasselbe wie Factur-X?",
        a: "Seit ZUGFeRD 2 technisch identisch; Factur-X ist der französische Name.",
      },
      {
        q: "Wo steckt das XML in der ZUGFeRD-PDF?",
        a: "Als Dateianhang, meist factur-x.xml oder zugferd-invoice.xml.",
      },
      { q: "Welcher Teil gilt: PDF oder XML?", a: "Bei Abweichungen der strukturierte XML-Teil." },
      { q: "Wird meine ZUGFeRD-Datei hochgeladen?", a: "Nein, alles läuft in Ihrem Browser." },
    ],
    sources: [SRC.bmfFaq, SRC.ferd],
    related: [
      {
        href: "/xrechnung-oeffnen",
        title: "XRechnung öffnen",
        description: "Reine XML-Rechnungen anzeigen.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "ist-pdf-eine-e-rechnung" } },
        title: "Ist eine PDF eine E-Rechnung?",
        description: "PDF, ZUGFeRD und XRechnung im Vergleich.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "xrechnung-vs-zugferd" } },
        title: "XRechnung vs. ZUGFeRD",
        description: "Unterschiede und Profile.",
      },
      { href: "/glossar", title: "Glossar", description: "Factur-X, PDF/A-3, EN 16931." },
    ],
  },
  {
    route: "/xrechnung-in-pdf-umwandeln",
    slug: "xrechnung-in-pdf-umwandeln",
    keyword: "xrechnung in pdf umwandeln",
    title: "XRechnung in PDF umwandeln: kostenlos & lesbar",
    description:
      "XRechnung (XML) in PDF umwandeln: Datei in den Viewer ziehen und „Als PDF speichern“ klicken. Kostenlos, ohne Upload. Was die PDF bedeutet – und was nicht.",
    h1: "XRechnung in PDF umwandeln: lesbare Kopie in Sekunden",
    summary:
      "Eine XRechnung wandeln Sie in eine lesbare PDF um, indem Sie die XML-Datei in den Viewer ziehen und „Als PDF speichern“ wählen. Die PDF ist nur eine Ansicht; aufbewahren müssen Sie die Original-XML.",
    lead: (
      <p>
        <strong>
          Eine XRechnung wandeln Sie in eine lesbare PDF um, indem Sie die XML-Datei in den Viewer
          ziehen und „Als PDF speichern“ wählen. Die PDF ist nur eine Ansicht – aufbewahren müssen
          Sie die Original-XML.
        </strong>
      </p>
    ),
    published: "2026-11-21",
    updated: "2026-11-21",
    sections: [
      {
        id: "anleitung",
        title: "So wandeln Sie eine XRechnung in PDF um",
        body: (
          <ol>
            <li>XML-Datei in das Feld oben ziehen.</li>
            <li>Rechnung kontrollieren.</li>
            <li>
              Auf „Als PDF speichern“ klicken – die PDF wird in Ihrem Browser erzeugt und
              heruntergeladen.
            </li>
          </ol>
        ),
      },
      {
        id: "wichtig",
        title: "Ersetzt die PDF die XRechnung?",
        body: (
          <Callout type="warn" title="Nein – Original aufbewahren">
            <p>
              Die erzeugte PDF ist eine <strong>lesbare Kopie</strong>, keine E-Rechnung.
              Aufzubewahren ist der strukturierte Teil unverändert in seiner ursprünglichen Form,
              also die XML-Datei, und zwar acht Jahre (§ 14b UStG). Die PDF eignet sich zum Ablegen,
              Drucken oder Weiterleiten intern.
            </p>
          </Callout>
        ),
      },
      {
        id: "umgekehrt",
        title: "Und umgekehrt: PDF in XRechnung?",
        body: (
          <p>
            Eine gewöhnliche PDF lässt sich nicht einfach in eine XRechnung „umwandeln“: Alle
            Angaben müssen als strukturierte Daten erzeugt werden. Das übernimmt Ihr
            Rechnungsprogramm; ein kostenloser Generator folgt in Kürze. Mehr im Ratgeber{" "}
            <NextLink href="/ratgeber/ist-pdf-eine-e-rechnung">
              Ist eine PDF eine E-Rechnung?
            </NextLink>
            .
          </p>
        ),
      },
    ],
    faq: [
      {
        q: "Wie wandle ich eine XRechnung in PDF um?",
        a: "XML in den Viewer ziehen und „Als PDF speichern“ wählen.",
      },
      {
        q: "Ist die PDF eine gültige E-Rechnung?",
        a: "Nein, sie ist eine lesbare Kopie. Maßgeblich bleibt die XML-Datei.",
      },
      {
        q: "Muss ich die XML trotzdem aufbewahren?",
        a: "Ja, acht Jahre und unverändert (§ 14b UStG).",
      },
      {
        q: "Wird meine Datei dabei hochgeladen?",
        a: "Nein. Die PDF wird vollständig in Ihrem Browser erzeugt.",
      },
      { q: "Funktioniert das auch mit CII und UBL?", a: "Ja, beide Syntaxen werden unterstützt." },
    ],
    sources: [SRC.bmfFaq, SRC.ustg14b],
    related: [
      {
        href: "/xrechnung-oeffnen",
        title: "XRechnung öffnen",
        description: "Format und Anleitung im Detail.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-empfangen" } },
        title: "E-Rechnung empfangen und archivieren",
        description: "Was 8 Jahre Aufbewahrung bedeutet.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "ist-pdf-eine-e-rechnung" } },
        title: "Ist eine PDF eine E-Rechnung?",
        description: "Der Unterschied erklärt.",
      },
    ],
  },
  {
    route: "/xrechnung-validator",
    slug: "xrechnung-validator",
    keyword: "xrechnung validator",
    title: "XRechnung Validator: kostenlos prüfen, ohne Upload",
    description:
      "XRechnung online prüfen: XML-Datei in den Validator ziehen, Fehler und Warnungen nach den offiziellen KoSIT-Regeln sehen. Kostenlos, ohne Upload, mit Lösungen.",
    h1: "XRechnung Validator: E-Rechnung kostenlos prüfen",
    summary:
      "Mit dem Validator prüfen Sie eine XRechnung oder E-Rechnung im XML-Format nach den offiziellen KoSIT-Regeln: Datei in das Feld ziehen, Fehler und Warnungen mit Erklärung und Lösung sehen – direkt im Browser, ohne Upload.",
    lead: (
      <p>
        <strong>
          Mit diesem Validator prüfen Sie eine XRechnung nach den offiziellen KoSIT-Regeln:
          XML-Datei in das Feld ziehen, und Sie sehen sofort, ob sie fehlerfrei ist – mit Regelcode,
          Text und Fundstelle für jeden Fund.
        </strong>{" "}
        Die Prüfung läuft vollständig in Ihrem Browser. Für viele Codes führt ein Link zur Erklärung
        mit korrigiertem XML.
      </p>
    ),
    published: "2026-12-12",
    updated: "2026-12-12",
    sections: [
      {
        id: "anleitung",
        title: "Wie prüfe ich eine XRechnung?",
        body: (
          <ol>
            <li>Speichern Sie die XML-Datei auf Ihrem Rechner (UBL oder CII).</li>
            <li>Ziehen Sie sie in das Feld oben oder wählen Sie „Datei auswählen“.</li>
            <li>
              Der Validator erkennt Format und Profil aus der Spezifikationskennung (BT-24) und
              prüft Struktur und Regeln.
            </li>
            <li>
              Öffnen Sie bei einem Fund die Erklärung, korrigieren Sie die Rechnung im
              Rechnungsprogramm und prüfen Sie erneut.
            </li>
          </ol>
        ),
      },
      {
        id: "pruefung",
        title: "Was prüft der Validator genau?",
        body: (
          <DataTable
            caption="Prüfstufen"
            head={["Stufe", "Was wird geprüft"]}
            rows={[
              [
                "1. Wohlgeformtheit",
                "Ist die Datei gültiges XML (Tags geschlossen, Zeichen korrekt)?",
              ],
              [
                "2. Profil",
                "Welche Spezifikation nennt BT-24: XRechnung 3.0 (Standard, Extension, CVD) oder reine EN 16931?",
              ],
              ["3. XML-Schema (XSD)", "Stimmt die Struktur mit UBL 2.1 bzw. CII D16B überein?"],
              [
                "4. EN-16931-Regeln",
                "Die europäischen Schematron-Regeln, z. B. Summen, Steuerkategorien, Pflichtfelder (BR-…).",
              ],
              [
                "5. XRechnung-Regeln",
                "Die deutschen Zusatzregeln, z. B. Käuferreferenz und Verkäuferkontakt (BR-DE-…).",
              ],
            ]}
          />
        ),
      },
      {
        id: "ergebnis",
        title: "Fehler, Warnung, Hinweis: Was ist der Unterschied?",
        body: (
          <>
            <p>
              Ein <strong>Fehler</strong> bedeutet, dass die Rechnung nicht regelkonform ist; Ihr
              Empfänger kann sie zurückweisen. Eine <strong>Warnung</strong> zeigt eine
              Auffälligkeit, die Sie prüfen sollten, die aber nicht zwingend zur Ablehnung führt.
              Ein <strong>Hinweis</strong> ist rein informativ.
            </p>
            <p>
              Welche Stufe ein Code hat, legt die offizielle Prüfkonfiguration fest und hängt
              teilweise vom Profil ab. Bei einer XRechnung mit Extension werden etwa einige
              Codelisten-Regeln nur als Hinweis gewertet. Der Validator übernimmt diese Einstufung
              unverändert.
            </p>
          </>
        ),
      },
      {
        id: "verbindlich",
        title: "Ist das Prüfergebnis verbindlich?",
        body: (
          <>
            <p>
              Der Validator nutzt die Prüfregeln und Schemas der offiziellen KoSIT-Konfiguration für
              XRechnung 3.0.2. Er ersetzt keine amtliche Bescheinigung, und Ihr Empfänger kann
              zusätzliche eigene Anforderungen stellen, zum Beispiel an Pflichtfelder oder den
              Übertragungsweg.
            </p>
            <Callout type="info" title="Ihre Daten bleiben bei Ihnen">
              <p>
                Datei und Ergebnis werden ausschließlich in Ihrem Browser verarbeitet. Es gibt
                keinen Upload und keine Speicherung auf einem Server.
              </p>
            </Callout>
          </>
        ),
      },
    ],
    faq: [
      {
        q: "Wie kann ich eine XRechnung kostenlos validieren?",
        a: "Ziehen Sie die XML-Datei in das Feld des Validators. Er prüft Struktur und Regeln nach der offiziellen KoSIT-Konfiguration und zeigt Fehler, Warnungen und Hinweise an – kostenlos und ohne Anmeldung.",
      },
      {
        q: "Wird meine Rechnung hochgeladen?",
        a: "Nein. Die Prüfung läuft vollständig im Browser. Die Datei verlässt Ihr Gerät nicht.",
      },
      {
        q: "Kann ich auch ZUGFeRD-Rechnungen prüfen?",
        a: "Der Validator prüft XML-Dateien mit der Kennung der XRechnung 3.0 oder der reinen EN 16931. Für eine ZUGFeRD-PDF extrahieren Sie zuerst das XML; ZUGFeRD-Profile ohne diese Kennung gehören nicht zu den unterstützten Profilen.",
      },
      {
        q: "Was bedeutet ein Fehler wie BR-DE-15?",
        a: "Jeder Code entspricht einer Regel der offiziellen Prüfkonfiguration. Zu vielen Codes finden Sie im Fehlercode-Verzeichnis die Ursache, die Lösung und ein korrigiertes XML-Beispiel.",
      },
    ],
    sources: [
      SRC.kositXr,
      {
        label: "KoSIT: Validator-Konfiguration XRechnung (GitHub)",
        url: "https://github.com/itplr-kosit/validator-configuration-xrechnung",
      },
    ],
    related: [
      {
        href: "/fehlercodes",
        title: "XRechnung Fehlercodes",
        description: "Ursache, Lösung und korrigiertes XML je Code.",
      },
      {
        href: "/xrechnung-oeffnen",
        title: "XRechnung öffnen",
        description: "Die Rechnung lesbar anzeigen.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "leitweg-id" } },
        title: "Leitweg-ID erklärt",
        description: "Aufbau, Beispiel, Fundort.",
      },
      {
        href: { pathname: "/ratgeber/[slug]", params: { slug: "xrechnung-vs-zugferd" } },
        title: "XRechnung vs. ZUGFeRD",
        description: "Die Formate im Vergleich.",
      },
    ],
  },
];

export const getToolPage = (route: string) => TOOL_PAGES.find((t) => t.route === route);
