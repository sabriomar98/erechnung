import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const leitwegId: Guide = {
  slug: "leitweg-id",
  keyword: "leitweg-id",
  title: "Leitweg-ID: Was ist das & wo finde ich sie? (Beispiel)",
  description:
    "Leitweg-ID einfach erklärt: Aufbau, Beispiel, Prüfziffer und wo Sie sie finden. Im B2B nicht nötig – wann Sie sie für die XRechnung an Behörden brauchen.",
  h1: "Leitweg-ID: Was ist das und wo finde ich sie?",
  summary:
    "Die Leitweg-ID ist die Adresse eines öffentlichen Auftraggebers für E-Rechnungen. Sie wird in der XRechnung im Feld Käuferreferenz (BT-10) angegeben; Sie erhalten sie vom Auftraggeber, im B2B-Geschäft wird sie nicht benötigt.",
  lead: (
    <p>
      <strong>
        Die Leitweg-ID ist die eindeutige Adresse eines öffentlichen Auftraggebers für E-Rechnungen.
        Sie gehört in der XRechnung in das Feld „Buyer reference“ (BT-10) und wird Ihnen vom
        Auftraggeber genannt.
      </strong>{" "}
      Zwischen Unternehmen wird keine Leitweg-ID benötigt.
    </p>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      Die Leitweg-ID adressiert Rechnungen an <strong>Behörden</strong> (Bund, Länder, Kommunen).
    </>,
    <>
      Aufbau: <strong>Grobadressierung – Feinadressierung – Prüfziffer</strong>, z. B.{" "}
      <code>04011000-1234512345-06</code>.
    </>,
    <>
      Sie bekommen sie vom Auftraggeber (Bestellung, Vertrag oder Anfrage) – es gibt kein
      allgemeines Verzeichnis.
    </>,
    <>
      Im <strong>B2B</strong> ist keine Leitweg-ID nötig; das Feld BT-10 füllen Sie mit der Referenz
      Ihres Kunden.
    </>,
    <>
      Fehlt BT-10 in einer XRechnung, meldet der Validator den Fehler{" "}
      <NextLink href="/fehlercodes/br-de-15">BR-DE-15</NextLink>.
    </>,
  ],
  sections: [
    {
      id: "was-ist",
      title: "Was ist eine Leitweg-ID?",
      body: (
        <>
          <p>
            Öffentliche Auftraggeber empfangen E-Rechnungen über zentrale Portale. Damit eine
            Rechnung bei der richtigen Stelle landet – etwa bei einem bestimmten Amt einer Stadt –
            braucht sie eine Adresse: die Leitweg-ID. Ihr Format ist von der KoSIT bundeseinheitlich
            festgelegt.
          </p>
        </>
      ),
    },
    {
      id: "aufbau",
      title: "Wie ist eine Leitweg-ID aufgebaut?",
      body: (
        <>
          <DataTable
            caption="Aufbau der Leitweg-ID"
            head={["Teil", "Beispiel", "Bedeutung"]}
            rows={[
              [
                "Grobadressierung (Pflicht)",
                "04011000",
                "Bund, Land, Kreis oder Gemeinde (2 bis 12 Stellen)",
              ],
              [
                "Feinadressierung (optional)",
                "1234512345",
                "die konkrete Stelle (bis zu 30 Zeichen: A–Z und 0–9)",
              ],
              ["Prüfziffer (Pflicht)", "06", "zwei Ziffern nach ISO/IEC 7064 Modulo 97-10"],
            ]}
          />
          <p>
            Die Teile werden mit Bindestrichen verbunden: <code>04011000-1234512345-06</code>. Ohne
            Feinadressierung sieht sie z. B. so aus: <code>04011000-12345-03</code>.
          </p>
          <Callout type="info" title="Prüfziffer wie bei der IBAN">
            <p>
              Die Prüfziffer wird mit demselben Verfahren berechnet wie bei der IBAN (Modulo 97-10).
              So fallen Tippfehler sofort auf.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "finden",
      title: "Wo finde ich die Leitweg-ID?",
      body: (
        <>
          <ul>
            <li>in der Bestellung oder im Auftrag der Behörde,</li>
            <li>im Vertrag oder in den Vergabeunterlagen,</li>
            <li>auf Nachfrage bei der Rechnungsstelle des Auftraggebers.</li>
          </ul>
          <p>
            Ein öffentliches Gesamtverzeichnis aller Leitweg-IDs gibt es nicht. Einige Länder und
            Kommunen veröffentlichen eigene Listen; verlassen Sie sich im Zweifel auf die Angabe
            Ihres Auftraggebers.
          </p>
        </>
      ),
    },
    {
      id: "b2b",
      title: "Brauche ich im B2B eine Leitweg-ID?",
      body: (
        <>
          <p>
            Nein. Laut BMF wird für E-Rechnungen zwischen Unternehmen grundsätzlich keine Leitweg-ID
            benötigt.
          </p>
          <p>
            Die XRechnung verlangt das Feld „Buyer reference“ (BT-10) aber trotzdem. Im B2B tragen
            Sie dort die Referenz ein, die Ihr Kunde Ihnen nennt – etwa seine Bestell- oder
            Kundennummer. Fehlt das Feld, schlägt die Prüfung mit{" "}
            <NextLink href="/fehlercodes/br-de-15">BR-DE-15</NextLink> fehl.
          </p>
        </>
      ),
    },
    {
      id: "pruefziffer",
      title: "Wie wird die Prüfziffer der Leitweg-ID berechnet?",
      body: (
        <>
          <p>
            Die Prüfziffer ist nicht änderbar und wird aus Grob- und Feinadressierung nach ISO/IEC
            7064 (Modulo 97-10) berechnet – dem Verfahren der IBAN. Am Beispiel{" "}
            <code>04011000-12345-03</code>:
          </p>
          <ol>
            <li>
              Grob- und Feinadressierung ohne Bindestrich aneinanderhängen:{" "}
              <code>0401100012345</code>.
            </li>
            <li>
              Zwei Nullen für die Prüfziffer anfügen: <code>040110001234500</code>.
            </li>
            <li>
              Die Zahl durch 97 teilen. Der Rest ist hier <strong>95</strong>.
            </li>
            <li>
              Prüfziffer = 98 − Rest = 98 − 95 = <strong>03</strong>.
            </li>
          </ol>
          <p>
            Passt die Prüfziffer nicht zu den übrigen Ziffern, liegt meist ein Tippfehler vor.
            Enthält die Feinadressierung Buchstaben (A–Z, Groß- und Kleinschreibung werden nicht
            unterschieden), werden sie für die Berechnung durch ihre Position im Alphabet ersetzt: A
            = 10, B = 11 bis Z = 35.
          </p>
        </>
      ),
    },
    {
      id: "fehler-praxis",
      title: "Häufige Fehler bei der Leitweg-ID",
      body: (
        <>
          <ul>
            <li>
              <strong>Leerzeichen oder fehlende Bindestriche:</strong> Übernehmen Sie die ID exakt
              wie angegeben.
            </li>
            <li>
              <strong>Falsches Feld:</strong> Die Leitweg-ID gehört in die Käuferreferenz (BT-10),
              nicht in die Bestellnummer.
            </li>
            <li>
              <strong>Alte oder unvollständige ID:</strong> Bitten Sie den Auftraggeber um die
              vollständige ID inklusive Prüfziffer.
            </li>
            <li>
              <strong>Feld leer gelassen:</strong> Dann meldet der Validator{" "}
              <NextLink href="/fehlercodes/br-de-15">BR-DE-15</NextLink>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "xml",
      title: "Wo steht die Leitweg-ID in der XRechnung?",
      body: (
        <>
          <p>Im Feld BT-10 – je nach Syntax:</p>
          <ul>
            <li>
              UBL:{" "}
              <code>&lt;cbc:BuyerReference&gt;04011000-12345-03&lt;/cbc:BuyerReference&gt;</code>
            </li>
            <li>
              CII:{" "}
              <code>&lt;ram:BuyerReference&gt;04011000-12345-03&lt;/ram:BuyerReference&gt;</code>
            </li>
          </ul>
          <p>
            Unser <NextLink href="/xrechnung-oeffnen">XRechnung Viewer</NextLink> zeigt das Feld als
            „Käuferreferenz / Leitweg-ID“ an.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Was ist eine Leitweg-ID?",
      a: "Die eindeutige Adresse eines öffentlichen Auftraggebers für E-Rechnungen, angegeben im Feld Käuferreferenz (BT-10).",
    },
    {
      q: "Wo finde ich die Leitweg-ID?",
      a: "In der Bestellung, im Vertrag oder bei der Rechnungsstelle des öffentlichen Auftraggebers. Ein allgemeines Verzeichnis gibt es nicht.",
    },
    {
      q: "Brauche ich eine Leitweg-ID für Rechnungen an Firmen?",
      a: "Nein. Im B2B ist keine Leitweg-ID nötig; das Pflichtfeld BT-10 füllen Sie mit der Referenz Ihres Kunden.",
    },
    {
      q: "Wie ist eine Leitweg-ID aufgebaut?",
      a: "Grobadressierung (2 bis 12 Stellen), optionale Feinadressierung (bis 30 Zeichen, A–Z und 0–9) und zweistellige Prüfziffer, getrennt durch Bindestriche.",
    },
    {
      q: "Was bedeutet der Fehler BR-DE-15?",
      a: "Das Pflichtfeld Buyer reference (BT-10) fehlt in der XRechnung – bei Behörden gehört dort die Leitweg-ID hinein.",
    },
    {
      q: "Wie prüfe ich, ob eine Leitweg-ID gültig ist?",
      a: "Über die Prüfziffer nach Modulo 97-10, wie bei der IBAN. Tippfehler werden so erkannt.",
    },
  ],
  sources: [SRC.leitwegSpec, SRC.bmfFaq, SRC.kositXr],
  related: [
    {
      href: { pathname: "/fehlercodes/[code]", params: { code: "br-de-15" } },
      title: "Fehler BR-DE-15 beheben",
      description: "Buyer reference (BT-10) fehlt.",
    },
    {
      href: "/xrechnung-oeffnen",
      title: "XRechnung öffnen",
      description: "Leitweg-ID und alle Felder ansehen.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "xrechnung-vs-zugferd" } },
      title: "XRechnung vs. ZUGFeRD",
      description: "Welches Format für Behörden?",
    },
  ],
  cta: {
    title: "Leitweg-ID in einer XRechnung prüfen?",
    text: "Öffnen Sie die Datei im Viewer – die Käuferreferenz wird direkt angezeigt.",
    label: "XRechnung öffnen",
    href: "/xrechnung-oeffnen",
  },
};
