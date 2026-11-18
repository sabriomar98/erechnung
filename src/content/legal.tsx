import type { ReactNode } from "react";
import { Placeholder as P } from "@/components/site/legal-page";
import { SITE_NAME } from "@/config/site";

// Legal texts are drafts: operator data is marked with <P> (grep TODO-IMPRESSUM) and the
// whole set must be reviewed before go-live. German version is authoritative.

type LegalDoc = { title: string; description: string; body: ReactNode };
type Locale = "de" | "en";

const operatorBlock = (
  <p>
    <P>Vor- und Nachname des Inhabers</P>
    <br />
    Toumaï Digital Solutions <P>Rechtsform</P>
    <br />
    <P>Straße und Hausnummer</P>
    <br />
    <P>Postleitzahl, Ort</P>
    <br />
    Marokko / Morocco
  </p>
);

const contactBlock = (
  <p>
    E-Mail: <P>E-Mail-Adresse</P>
    <br />
    Telefon: <P>Telefonnummer</P>
  </p>
);

export const impressum: Record<Locale, LegalDoc> = {
  de: {
    title: "Impressum",
    description: `Impressum von ${SITE_NAME} – Angaben gemäß § 5 DDG.`,
    body: (
      <>
        <h2>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</h2>
        {operatorBlock}
        <h2>Kontakt</h2>
        {contactBlock}
        <h2>Register und Steuern</h2>
        <p>
          Handelsregister (Registre de Commerce): <P>RC-Nummer und Ort</P>
          <br />
          ICE: <P>ICE-Nummer</P>
          <br />
          Identifiant Fiscal: <P>IF-Nummer</P>
        </p>
        <h2>Verantwortlich für den Inhalt</h2>
        <p>
          <P>Vor- und Nachname, Anschrift wie oben</P>
        </p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>
          Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
          Verbraucherschlichtungsstelle teilzunehmen.
        </p>
        <h2>Haftung für Inhalte</h2>
        <p>
          Die Inhalte dieser Website wurden mit Sorgfalt erstellt, stellen aber keine Steuer- oder
          Rechtsberatung dar. Für die Richtigkeit, Vollständigkeit und Aktualität übernehmen wir
          keine Gewähr. Maßgeblich sind die Veröffentlichungen des Bundesministeriums der Finanzen
          und der KoSIT.
        </p>
      </>
    ),
  },
  en: {
    title: "Legal notice",
    description: `Legal notice (Impressum) of ${SITE_NAME}.`,
    body: (
      <>
        <p>This is a translation. The German version (Impressum) is legally binding.</p>
        <h2>Information pursuant to § 5 German Digital Services Act (DDG)</h2>
        {operatorBlock}
        <h2>Contact</h2>
        {contactBlock}
        <h2>Registration and tax</h2>
        <p>
          Trade register (Registre de Commerce): <P>RC number and city</P>
          <br />
          ICE: <P>ICE number</P>
          <br />
          Tax ID (IF): <P>IF number</P>
        </p>
        <h2>Liability for content</h2>
        <p>
          The content of this website has been prepared with care but is not tax or legal advice. We
          give no warranty for correctness, completeness or timeliness.
        </p>
      </>
    ),
  },
};

export const datenschutz: Record<Locale, LegalDoc> = {
  de: {
    title: "Datenschutzerklärung",
    description: `Datenschutzerklärung von ${SITE_NAME}: Ihre Rechnungsdateien verlassen Ihren Browser nicht.`,
    body: (
      <>
        <h2>1. Das Wichtigste in Kürze</h2>
        <ul>
          <li>
            Dateien, die Sie in unsere Werkzeuge laden (z. B. E-Rechnungen), werden ausschließlich
            lokal in Ihrem Browser verarbeitet. Sie werden nicht an uns oder Dritte übertragen und
            nicht gespeichert.
          </li>
          <li>Wir setzen keine Cookies und keine Tracking-Dienste mit Wiedererkennung ein.</li>
          <li>
            Für Hosting und eine cookielose, anonyme Reichweitenmessung nutzen wir Vercel (siehe
            unten).
          </li>
        </ul>
        <h2>2. Verantwortlicher</h2>
        {operatorBlock}
        {contactBlock}
        <h2>3. Vertreter in der EU (Art. 27 DSGVO)</h2>
        <p>
          <P>
            Name und Anschrift des EU-Vertreters – erforderlich, da der Verantwortliche außerhalb
            der EU sitzt und Personen in der EU adressiert
          </P>
        </p>
        <h2>4. Hosting und Server-Logfiles</h2>
        <p>
          Diese Website wird bei Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA,
          gehostet. Beim Aufruf verarbeitet Vercel technisch notwendige Daten (u. a. IP-Adresse,
          Zeitpunkt, aufgerufene Adresse, Browserkennung), um die Website auszuliefern und vor
          Angriffen zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (sicherer und
          effizienter Betrieb). Serverfunktionen laufen in der Region Frankfurt (EU). Vercel ist
          unter dem EU-US Data Privacy Framework zertifiziert; zusätzlich bestehen
          Standardvertragsklauseln. Mit Vercel besteht ein Vertrag zur Auftragsverarbeitung.
        </p>
        <h2>5. Reichweitenmessung (Vercel Web Analytics, Speed Insights)</h2>
        <p>
          Wir messen Seitenaufrufe und Ladezeiten mit Vercel Web Analytics und Speed Insights. Es
          werden keine Cookies gesetzt und keine Informationen auf Ihrem Endgerät gespeichert.
          Besucher werden über einen täglich wechselnden Hash identifiziert, der keine
          Wiedererkennung über Tage hinweg erlaubt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO
          (Verbesserung des Angebots). Inhalte Ihrer Dateien werden dabei nie übertragen.
        </p>
        <h2>6. Kontakt per E-Mail</h2>
        <p>
          Wenn Sie uns schreiben, verarbeiten wir Ihre Angaben zur Bearbeitung der Anfrage (Art. 6
          Abs. 1 lit. b bzw. f DSGVO) und löschen sie, sobald sie nicht mehr erforderlich sind.
        </p>
        <h2>7. Ihre Rechte</h2>
        <p>
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO) sowie das Recht auf Beschwerde bei
          einer Datenschutz-Aufsichtsbehörde.
        </p>
        <h2>8. Änderungen</h2>
        <p>
          Wir passen diese Erklärung an, wenn sich unsere Dienste ändern (z. B. bei Einführung von
          Benutzerkonten). Es gilt die jeweils hier veröffentlichte Fassung.
        </p>
      </>
    ),
  },
  en: {
    title: "Privacy policy",
    description: `Privacy policy of ${SITE_NAME}: your invoice files never leave your browser.`,
    body: (
      <>
        <p>This is a translation. The German version is legally binding.</p>
        <h2>1. Summary</h2>
        <ul>
          <li>
            Files you load into our tools (e.g. e-invoices) are processed only locally in your
            browser. They are never sent to us or third parties and never stored.
          </li>
          <li>We use no cookies and no tracking services that recognise you.</li>
          <li>We use Vercel for hosting and cookieless, anonymous audience measurement.</li>
        </ul>
        <h2>2. Controller</h2>
        {operatorBlock}
        {contactBlock}
        <h2>3. EU representative (Art. 27 GDPR)</h2>
        <p>
          <P>Name and address of the EU representative</P>
        </p>
        <h2>4. Hosting and server logs</h2>
        <p>
          This website is hosted by Vercel Inc., USA. Vercel processes technically necessary data
          (e.g. IP address, time, requested URL, user agent) to deliver the website and protect it
          against attacks (Art. 6(1)(f) GDPR). Server functions run in Frankfurt (EU). Vercel is
          certified under the EU-US Data Privacy Framework; standard contractual clauses and a data
          processing agreement are in place.
        </p>
        <h2>5. Audience measurement</h2>
        <p>
          We use Vercel Web Analytics and Speed Insights without cookies and without storing
          anything on your device (Art. 6(1)(f) GDPR). File contents are never transmitted.
        </p>
        <h2>6. Your rights</h2>
        <p>
          You have the rights of access, rectification, erasure, restriction, portability and
          objection (Art. 15–21 GDPR) and the right to lodge a complaint with a supervisory
          authority.
        </p>
      </>
    ),
  },
};

export const nutzungsbedingungen: Record<Locale, LegalDoc> = {
  de: {
    title: "Nutzungsbedingungen",
    description: `Nutzungsbedingungen für die kostenlosen Werkzeuge von ${SITE_NAME}.`,
    body: (
      <>
        <h2>1. Leistung</h2>
        <p>
          {SITE_NAME} stellt kostenlose Werkzeuge zum Anzeigen, Prüfen und Erstellen elektronischer
          Rechnungen bereit. Die Nutzung erfordert keine Registrierung. Ein Anspruch auf
          Verfügbarkeit besteht nicht.
        </p>
        <h2>2. Keine Steuer- oder Rechtsberatung</h2>
        <p>
          Die Werkzeuge und Inhalte sind Hilfsmittel und ersetzen keine Steuer- oder Rechtsberatung.
          Die Darstellung einer E-Rechnung ist eine Lesehilfe; maßgeblich sind die strukturierten
          Daten der Originaldatei.
        </p>
        <h2>3. Haftung</h2>
        <p>
          Wir haften unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie bei Verletzung von
          Leben, Körper oder Gesundheit. Im Übrigen ist die Haftung für die unentgeltliche Nutzung
          ausgeschlossen, soweit gesetzlich zulässig.
        </p>
        <h2>4. Ihre Dateien</h2>
        <p>
          Sie bleiben Inhaber Ihrer Dateien. Da die Verarbeitung lokal in Ihrem Browser erfolgt,
          erhalten wir keinen Zugriff darauf.
        </p>
        <h2>5. Anwendbares Recht</h2>
        <p>
          <P>Rechtswahl und Gerichtsstand – mit Rechtsberatung festlegen</P>
        </p>
      </>
    ),
  },
  en: {
    title: "Terms of use",
    description: `Terms of use for the free tools of ${SITE_NAME}.`,
    body: (
      <>
        <p>This is a translation. The German version is legally binding.</p>
        <h2>1. Service</h2>
        <p>
          {SITE_NAME} provides free tools to view, check and create electronic invoices. No
          registration is required. There is no entitlement to availability.
        </p>
        <h2>2. No tax or legal advice</h2>
        <p>
          The tools and content are aids and do not replace tax or legal advice. The structured data
          of the original file is authoritative.
        </p>
        <h2>3. Liability</h2>
        <p>
          We are liable without limitation for intent and gross negligence and for injury to life,
          body or health. Otherwise liability for free use is excluded as far as legally permitted.
        </p>
      </>
    ),
  },
};

const licenseList = (
  <ul>
    <li>
      Prüfregeln XRechnung: KoSIT – validator-configuration-xrechnung, xrechnung-schematron (Apache
      License 2.0)
    </li>
    <li>Prüfregeln EN 16931: CEN / ConnectingEurope eInvoicing-EN16931 (EUPL 1.2)</li>
    <li>SaxonJS 2.7: © Saxonica Ltd, Saxonica Public License 1.0, unverändert weitergegeben</li>
    <li>libxml2 (via xmllint-wasm): MIT License</li>
    <li>@e-invoice-eu/core: © Guido Flohr, WTFPL</li>
    <li>pdf-lib: MIT License; fast-xml-parser: MIT License; @xmldom/xmldom: MIT License</li>
    <li>Next.js, React, Tailwind CSS, lucide: MIT/ISC License</li>
    <li>Schriftart Geist: SIL Open Font License 1.1</li>
  </ul>
);

export const lizenzen: Record<Locale, LegalDoc> = {
  de: {
    title: "Lizenzen und Quellen",
    description: `Verwendete Open-Source-Komponenten und offizielle Prüfregeln von ${SITE_NAME}.`,
    body: (
      <>
        <p>
          {SITE_NAME} verwendet die offiziellen Prüfregeln und folgende Komponenten. Wir danken
          allen Autorinnen und Autoren.
        </p>
        {licenseList}
        <h2>Hinweis zu SaxonJS</h2>
        <p>
          SaxonJS is Copyright © Saxonica Ltd. THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS
          AND CONTRIBUTORS &quot;AS IS&quot; AND ANY EXPRESS OR IMPLIED WARRANTIES ARE DISCLAIMED.
        </p>
      </>
    ),
  },
  en: {
    title: "Licenses and sources",
    description: `Open-source components and official validation rules used by ${SITE_NAME}.`,
    body: (
      <>
        <p>{SITE_NAME} uses the official validation rules and the following components.</p>
        {licenseList}
        <h2>SaxonJS notice</h2>
        <p>
          SaxonJS is Copyright © Saxonica Ltd. THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS
          AND CONTRIBUTORS &quot;AS IS&quot; AND ANY EXPRESS OR IMPLIED WARRANTIES ARE DISCLAIMED.
        </p>
      </>
    ),
  },
};
