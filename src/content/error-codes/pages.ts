import type { ErrorCodePage } from "./types";

// Hand-written explanations. The official rule text is NEVER typed here: it is read from
// rules.generated.json (extracted from the pinned KoSIT configuration) at render time.
const U = "2026-11-21";

export const ERROR_PAGES: ErrorCodePage[] = [
  {
    slug: "br-de-15",
    codes: ["BR-DE-15"],
    title: "Käuferreferenz (Leitweg-ID) fehlt",
    summary:
      "Die XRechnung enthält keine Käuferreferenz (BT-10). Bei Rechnungen an Behörden gehört dort die Leitweg-ID hinein, bei Unternehmen die Referenz, die Ihr Kunde Ihnen nennt.",
    terms: [{ id: "BT-10", name: "Buyer reference (Käuferreferenz)" }],
    causes: [
      "Im Rechnungsprogramm wurde beim Kunden keine Leitweg-ID bzw. Referenz hinterlegt.",
      "Das Programm erzeugt EN 16931 ohne die deutschen XRechnung-Zusatzregeln.",
      "Das Feld wurde mit Leerzeichen gefüllt – leere Werte gelten als fehlend.",
    ],
    fix: [
      "Fragen Sie beim Auftraggeber die Leitweg-ID (Behörde) bzw. eine Referenz wie die Bestellnummer (Unternehmen) ab.",
      "Hinterlegen Sie den Wert im Kundenstamm Ihres Rechnungsprogramms.",
      "Erzeugen Sie die XRechnung neu und prüfen Sie sie erneut.",
    ],
    xml: {
      wrong: `<cbc:IssueDate>2026-11-16</cbc:IssueDate>
<cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
<cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
<cac:AccountingSupplierParty>`,
      fixed: `<cbc:IssueDate>2026-11-16</cbc:IssueDate>
<cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>
<cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
+<cbc:BuyerReference>04011000-12345-03</cbc:BuyerReference>
<cac:AccountingSupplierParty>`,
      note: "In CII heißt das Feld ram:BuyerReference und steht in ApplicableHeaderTradeAgreement.",
    },
    related: ["br-de-21", "peppol-en16931-r010", "br-de-2"],
    updated: U,
  },
  {
    slug: "br-de-21",
    codes: ["BR-DE-21"],
    title: "Falsche Spezifikationskennung (keine XRechnung)",
    summary:
      "Die Rechnung gibt in BT-24 nicht die Kennung der XRechnung an. Meist handelt es sich um eine reine EN-16931- oder ZUGFeRD-Rechnung, die gegen die XRechnung-Regeln geprüft wurde.",
    terms: [{ id: "BT-24", name: "Specification identifier (Spezifikationskennung)" }],
    causes: [
      "Die Datei ist eine ZUGFeRD-/Factur-X-Rechnung (Profil EN 16931) und keine XRechnung.",
      "Das Programm schreibt eine veraltete Kennung (z. B. XRechnung 2.x).",
      "Die Kennung wurde von Hand eingetragen und enthält einen Tippfehler.",
    ],
    fix: [
      "Prüfen Sie, welches Format Ihr Kunde verlangt. Für eine ZUGFeRD-Rechnung ist diese Warnung kein Fehler des Formats.",
      "Für eine XRechnung 3.0 muss BT-24 genau urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0 lauten.",
      "Aktualisieren Sie Ihr Rechnungsprogramm, wenn es eine alte Version schreibt.",
    ],
    xml: {
      wrong: `-<cbc:CustomizationID>urn:cen.eu:en16931:2017</cbc:CustomizationID>
<cbc:ID>RE-2026-0042</cbc:ID>`,
      fixed: `+<cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
<cbc:ID>RE-2026-0042</cbc:ID>`,
      note: "In CII steht die Kennung in rsm:ExchangedDocumentContext/ram:GuidelineSpecifiedDocumentContextParameter/ram:ID.",
    },
    related: ["br-de-15", "br-de-17"],
    updated: U,
  },
  {
    slug: "br-de-tmp-32",
    codes: ["BR-DE-TMP-32"],
    title: "Liefer- bzw. Leistungsdatum fehlt",
    summary:
      "Die Rechnung nennt weder ein Lieferdatum (BT-72) noch einen Leistungszeitraum (BG-14) – weder für die ganze Rechnung noch für jede Position. Der Hinweis hat nur Informationscharakter, das Leistungsdatum ist aber eine umsatzsteuerliche Pflichtangabe.",
    terms: [
      { id: "BT-72", name: "Actual delivery date (Liefer-/Leistungsdatum)" },
      { id: "BG-14", name: "Invoicing period (Leistungszeitraum)" },
      { id: "BG-26", name: "Invoice line period (Zeitraum je Position)" },
    ],
    causes: [
      "Das Leistungsdatum steht nur als Freitext in einer Bemerkung.",
      "Das Programm übernimmt das Rechnungsdatum nicht als Leistungsdatum.",
    ],
    fix: [
      "Geben Sie das tatsächliche Liefer-/Leistungsdatum (BT-72) an,",
      "oder einen Leistungszeitraum mit Beginn und Ende (BG-14),",
      "oder einen Zeitraum in jeder Rechnungsposition (BG-26).",
    ],
    xml: {
      wrong: `<cac:AccountingCustomerParty>…</cac:AccountingCustomerParty>
<cac:PaymentMeans>`,
      fixed: `<cac:AccountingCustomerParty>…</cac:AccountingCustomerParty>
+<cac:Delivery>
+  <cbc:ActualDeliveryDate>2026-11-06</cbc:ActualDeliveryDate>
+</cac:Delivery>
<cac:PaymentMeans>`,
    },
    related: ["br-de-15", "br-de-17"],
    updated: U,
  },
  {
    slug: "br-de-17",
    codes: ["BR-DE-17"],
    title: "Nicht vorgesehene Rechnungsart (BT-3)",
    summary:
      "Der Rechnungstypcode (BT-3) ist keiner der Codes, die XRechnung vorsieht. Erlaubt sind u. a. 380 (Rechnung), 381 (Gutschrift/Rechnungskorrektur), 384 (korrigierte Rechnung), 389 (Selbstfakturierung) und 326 (Teilrechnung).",
    terms: [{ id: "BT-3", name: "Invoice type code (Rechnungsart)" }],
    causes: [
      "Das Programm verwendet einen allgemeinen Code aus UNTDID 1001, den XRechnung nicht vorsieht.",
      "Eine Proforma- oder Abschlagsrechnung wurde mit einem unpassenden Code exportiert.",
    ],
    fix: [
      "Prüfen Sie, welche Art von Rechnung Sie stellen (normale Rechnung meist 380).",
      "Stellen Sie im Programm den passenden Code ein oder lassen Sie ihn vom Hersteller korrigieren.",
    ],
    xml: {
      wrong: `<cbc:ID>RE-2026-0042</cbc:ID>
<cbc:IssueDate>2026-11-16</cbc:IssueDate>
-<cbc:InvoiceTypeCode>325</cbc:InvoiceTypeCode>`,
      fixed: `<cbc:ID>RE-2026-0042</cbc:ID>
<cbc:IssueDate>2026-11-16</cbc:IssueDate>
+<cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>`,
      note: "In CII: rsm:ExchangedDocument/ram:TypeCode.",
    },
    related: ["br-de-26", "br-de-21"],
    updated: U,
  },
  {
    slug: "br-de-18",
    codes: ["BR-DE-18"],
    title: "Skonto-Angabe im falschen Format",
    summary:
      "Skonto steht in den Zahlungsbedingungen (BT-20), aber nicht im maschinenlesbaren Format, das die XRechnung vorschreibt. Jede Skontozeile muss mit # beginnen und SKONTO, TAGE und PROZENT in Großbuchstaben enthalten.",
    terms: [{ id: "BT-20", name: "Payment terms (Zahlungsbedingungen)" }],
    causes: [
      "Skonto wurde als normaler Satz geschrieben („2 % Skonto bei Zahlung in 10 Tagen“).",
      "Prozentwert ohne zwei Nachkommastellen oder mit Komma statt Punkt.",
      "Fehlender Zeilenumbruch am Ende der Skontozeile oder zusätzliche Leerzeichen.",
    ],
    fix: [
      "Schreiben Sie jede Skontostufe als eigene Zeile: #SKONTO#TAGE=10#PROZENT=2.00#",
      "Bei einer Teilbasis ergänzen Sie #BASISBETRAG=…# (mit Punkt als Dezimaltrenner).",
      "Beenden Sie jede Skontozeile mit einem Zeilenumbruch; freien Text schreiben Sie in eine eigene Zeile.",
    ],
    xml: {
      wrong: `<cac:PaymentTerms>
-  <cbc:Note>2 % Skonto bei Zahlung innerhalb von 10 Tagen</cbc:Note>
</cac:PaymentTerms>`,
      fixed: `<cac:PaymentTerms>
+  <cbc:Note>#SKONTO#TAGE=10#PROZENT=2.00#
+Zahlbar innerhalb von 30 Tagen ohne Abzug.</cbc:Note>
</cac:PaymentTerms>`,
      note: "In CII: ram:SpecifiedTradePaymentTerms/ram:Description.",
    },
    related: ["br-de-1", "br-co-16"],
    updated: U,
  },
  {
    slug: "br-de-2",
    codes: ["BR-DE-2", "BR-DE-5", "BR-DE-6", "BR-DE-7", "BR-DE-27", "BR-DE-28"],
    title: "Kontaktdaten des Verkäufers fehlen oder sind ungültig",
    metaTitle: "BR-DE-2: Kontaktdaten des Verkäufers fehlen",
    summary:
      "Eine XRechnung muss einen Ansprechpartner des Rechnungsstellers mit Name, Telefonnummer und E-Mail-Adresse enthalten (Gruppe BG-6). BR-DE-27 und BR-DE-28 warnen, wenn Telefonnummer oder E-Mail-Adresse formal unplausibel sind.",
    terms: [
      { id: "BG-6", name: "Seller contact (Kontakt des Verkäufers)" },
      { id: "BT-41", name: "Seller contact point (Ansprechpartner)" },
      { id: "BT-42", name: "Seller contact telephone number" },
      { id: "BT-43", name: "Seller contact email address" },
    ],
    causes: [
      "Im Firmenprofil des Rechnungsprogramms fehlen Ansprechpartner, Telefon oder E-Mail.",
      "Die Telefonnummer enthält weniger als drei Ziffern (BR-DE-27).",
      "Die E-Mail-Adresse hat kein oder mehr als ein @-Zeichen bzw. Leerzeichen (BR-DE-28).",
    ],
    fix: [
      "Hinterlegen Sie im Firmenprofil einen Ansprechpartner (Person oder Abteilung, z. B. „Buchhaltung“).",
      "Tragen Sie eine vollständige Telefonnummer und eine gültige E-Mail-Adresse ein.",
      "Erzeugen Sie die Rechnung neu.",
    ],
    xml: {
      wrong: `<cac:Party>
  <cac:PartyName><cbc:Name>Malerei Sonnenschein</cbc:Name></cac:PartyName>
-  <cac:Contact>
-    <cbc:ElectronicMail>info</cbc:ElectronicMail>
-  </cac:Contact>
</cac:Party>`,
      fixed: `<cac:Party>
  <cac:PartyName><cbc:Name>Malerei Sonnenschein</cbc:Name></cac:PartyName>
+  <cac:Contact>
+    <cbc:Name>Buchhaltung</cbc:Name>
+    <cbc:Telephone>+49 30 1234567</cbc:Telephone>
+    <cbc:ElectronicMail>buchhaltung@malerei.example</cbc:ElectronicMail>
+  </cac:Contact>
</cac:Party>`,
      note: "In CII: ram:SellerTradeParty/ram:DefinedTradeContact mit PersonName, TelephoneUniversalCommunication und EmailURIUniversalCommunication.",
    },
    related: ["br-de-3", "br-de-15", "peppol-en16931-r010"],
    updated: U,
  },
  {
    slug: "br-de-3",
    codes: ["BR-DE-3", "BR-DE-4", "BR-DE-8", "BR-DE-9", "BR-DE-10", "BR-DE-11"],
    title: "Ort oder Postleitzahl fehlt",
    summary:
      "Für Verkäufer, Käufer und – falls angegeben – die Lieferanschrift verlangt die XRechnung Ort und Postleitzahl. Diese Regeln greifen, wenn eines der beiden Felder leer ist.",
    terms: [
      { id: "BT-37 / BT-38", name: "Seller city / post code" },
      { id: "BT-52 / BT-53", name: "Buyer city / post code" },
      { id: "BT-77 / BT-78", name: "Deliver to city / post code" },
    ],
    causes: [
      "Die Adresse ist im Kundenstamm in einer einzigen Zeile erfasst.",
      "PLZ und Ort stehen zusammen im Feld „Ort“.",
      "Eine Lieferanschrift wurde nur mit Straße angelegt.",
    ],
    fix: [
      "Erfassen Sie Straße, PLZ und Ort in getrennten Feldern.",
      "Prüfen Sie auch die Lieferanschrift, falls die Rechnung eine enthält.",
    ],
    xml: {
      wrong: `<cac:PostalAddress>
  <cbc:StreetName>Rathausplatz 1</cbc:StreetName>
-  <cbc:CityName>12345 Musterstadt</cbc:CityName>
  <cac:Country><cbc:IdentificationCode>DE</cbc:IdentificationCode></cac:Country>
</cac:PostalAddress>`,
      fixed: `<cac:PostalAddress>
  <cbc:StreetName>Rathausplatz 1</cbc:StreetName>
+  <cbc:CityName>Musterstadt</cbc:CityName>
+  <cbc:PostalZone>12345</cbc:PostalZone>
  <cac:Country><cbc:IdentificationCode>DE</cbc:IdentificationCode></cac:Country>
</cac:PostalAddress>`,
      note: "In CII: ram:PostalTradeAddress mit ram:PostcodeCode und ram:CityName.",
    },
    related: ["br-de-2", "br-de-15", "br-cl-14"],
    updated: U,
  },
  {
    slug: "br-de-1",
    codes: [
      "BR-DE-1",
      "BR-DE-23-a",
      "BR-DE-23-b",
      "BR-DE-24-a",
      "BR-DE-24-b",
      "BR-DE-25-a",
      "BR-DE-25-b",
      "BR-DE-30",
      "BR-DE-31",
    ],
    title: "Zahlungsangaben fehlen oder passen nicht zur Zahlungsart",
    metaTitle: "BR-DE-1: Zahlungsangaben fehlen oder falsch",
    summary:
      "Eine XRechnung muss Zahlungsanweisungen (BG-16) enthalten, und die Angaben müssen zur gewählten Zahlungsart (BT-81) passen: bei Überweisung eine Kontoverbindung (BG-17), bei Karte Kartendaten (BG-18), bei Lastschrift Mandatsdaten (BG-19) – und jeweils nur diese.",
    terms: [
      { id: "BG-16", name: "Payment instructions" },
      { id: "BT-81", name: "Payment means type code (Zahlungsart)" },
      { id: "BG-17 / BG-18 / BG-19", name: "Credit transfer / Payment card / Direct debit" },
      { id: "BT-90 / BT-91", name: "Gläubiger-ID / belastetes Konto" },
    ],
    causes: [
      "Es wurde gar keine Zahlungsart exportiert (BR-DE-1).",
      "Zahlungsart 58 (SEPA-Überweisung) ohne IBAN (BR-DE-23-a).",
      "Überweisung und Lastschrift gleichzeitig angegeben (BR-DE-23-b / 25-b).",
      "Lastschrift ohne Gläubiger-ID oder ohne belastetes Konto (BR-DE-30 / 31).",
    ],
    fix: [
      "Wählen Sie genau eine passende Zahlungsart, z. B. 58 für SEPA-Überweisung.",
      "Ergänzen Sie die dazu gehörenden Daten: bei Überweisung IBAN (und optional BIC und Kontoinhaber).",
      "Entfernen Sie Angaben, die zu einer anderen Zahlungsart gehören.",
    ],
    xml: {
      wrong: `<cac:PaymentMeans>
  <cbc:PaymentMeansCode>58</cbc:PaymentMeansCode>
  <cbc:PaymentID>RE-2026-0042</cbc:PaymentID>
</cac:PaymentMeans>`,
      fixed: `<cac:PaymentMeans>
  <cbc:PaymentMeansCode>58</cbc:PaymentMeansCode>
  <cbc:PaymentID>RE-2026-0042</cbc:PaymentID>
+  <cac:PayeeFinancialAccount>
+    <cbc:ID>DE02120300000000202051</cbc:ID>
+  </cac:PayeeFinancialAccount>
</cac:PaymentMeans>`,
      note: "In CII: ram:SpecifiedTradeSettlementPaymentMeans/ram:PayeePartyCreditorFinancialAccount/ram:IBANID.",
    },
    related: ["br-de-19", "br-de-18"],
    updated: U,
  },
  {
    slug: "br-de-19",
    codes: ["BR-DE-19", "BR-DE-20"],
    title: "IBAN ungültig",
    summary:
      "Bei SEPA-Überweisung (Code 58) bzw. SEPA-Lastschrift (Code 59) soll das Konto eine formal korrekte IBAN sein. Die Warnung erscheint, wenn die Prüfziffer nicht stimmt oder ein anderes Format verwendet wurde.",
    terms: [
      { id: "BT-84", name: "Payment account identifier (IBAN des Zahlungsempfängers)" },
      { id: "BT-91", name: "Debited account identifier (belastetes Konto)" },
    ],
    causes: [
      "Tippfehler in der IBAN (falsche Prüfziffer).",
      "Alte Kontonummer/BLZ statt IBAN eingetragen.",
      "IBAN mit Sonderzeichen oder Kleinbuchstaben exportiert.",
    ],
    fix: [
      "Kopieren Sie die IBAN aus dem Online-Banking statt sie abzutippen.",
      "Tragen Sie sie ohne Leerzeichen in Großbuchstaben ein (DE + 20 Zeichen).",
    ],
    xml: {
      wrong: `<cac:PayeeFinancialAccount>
-  <cbc:ID>DE02 1203 0000 0000 2020 52</cbc:ID>
</cac:PayeeFinancialAccount>`,
      fixed: `<cac:PayeeFinancialAccount>
+  <cbc:ID>DE02120300000000202051</cbc:ID>
</cac:PayeeFinancialAccount>`,
    },
    related: ["br-de-1"],
    updated: U,
  },
  {
    slug: "br-de-16",
    codes: ["BR-DE-16"],
    title: "USt-IdNr. oder Steuernummer des Verkäufers fehlt",
    summary:
      "Sobald die Rechnung Umsatzsteuer-Kategorien wie S (Normalsatz), Z, E oder AE verwendet, muss sie die USt-IdNr. (BT-31) oder die Steuernummer (BT-32) des Verkäufers – oder einen Steuervertreter – enthalten.",
    terms: [
      { id: "BT-31", name: "Seller VAT identifier (USt-IdNr.)" },
      { id: "BT-32", name: "Seller tax registration identifier (Steuernummer)" },
    ],
    causes: [
      "USt-IdNr. und Steuernummer fehlen im Firmenprofil.",
      "Die Steuernummer wurde mit falschem Schema exportiert und daher nicht erkannt.",
    ],
    fix: [
      "Hinterlegen Sie USt-IdNr. oder Steuernummer im Firmenprofil.",
      "In UBL: USt-IdNr. mit TaxScheme „VAT“, Steuernummer mit einem anderen TaxScheme (z. B. „FC“).",
    ],
    xml: {
      wrong: `<cac:Party>
  <cac:PartyName><cbc:Name>Malerei Sonnenschein</cbc:Name></cac:PartyName>
  <cac:PartyLegalEntity>…</cac:PartyLegalEntity>
</cac:Party>`,
      fixed: `<cac:Party>
  <cac:PartyName><cbc:Name>Malerei Sonnenschein</cbc:Name></cac:PartyName>
+  <cac:PartyTaxScheme>
+    <cbc:CompanyID>DE123456789</cbc:CompanyID>
+    <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
+  </cac:PartyTaxScheme>
  <cac:PartyLegalEntity>…</cac:PartyLegalEntity>
</cac:Party>`,
      note: 'In CII: ram:SpecifiedTaxRegistration/ram:ID mit schemeID="VA" (USt-IdNr.) oder "FC" (Steuernummer).',
    },
    related: ["br-co-09", "br-de-14"],
    updated: U,
  },
  {
    slug: "br-de-14",
    codes: ["BR-DE-14"],
    title: "Steuersatz in der Umsatzsteuer-Aufschlüsselung fehlt",
    metaTitle: "BR-DE-14: Steuersatz (BT-119) fehlt",
    summary:
      "In jeder Zeile der Umsatzsteuer-Aufschlüsselung (BG-23) muss der Steuersatz (BT-119) stehen – auch wenn er 0 % beträgt.",
    terms: [{ id: "BT-119", name: "VAT category rate (Steuersatz)" }],
    causes: ["Bei steuerfreien oder 0-%-Umsätzen wurde der Satz weggelassen statt 0 einzutragen."],
    fix: ["Tragen Sie für jede Steuerkategorie den Satz ein, bei steuerfreien Umsätzen 0."],
    xml: {
      wrong: `<cac:TaxCategory>
  <cbc:ID>E</cbc:ID>
  <cbc:TaxExemptionReason>Kleinunternehmer gemäß § 19 UStG</cbc:TaxExemptionReason>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:TaxCategory>`,
      fixed: `<cac:TaxCategory>
  <cbc:ID>E</cbc:ID>
+  <cbc:Percent>0</cbc:Percent>
  <cbc:TaxExemptionReason>Kleinunternehmer gemäß § 19 UStG</cbc:TaxExemptionReason>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:TaxCategory>`,
    },
    related: ["br-e-10", "br-s-08", "br-de-16"],
    updated: U,
  },
  {
    slug: "br-de-26",
    codes: ["BR-DE-26"],
    title: "Korrigierte Rechnung ohne Bezug auf die Ursprungsrechnung",
    metaTitle: "BR-DE-26: Bezug auf Ursprungsrechnung fehlt",
    summary:
      "Bei Rechnungsart 384 (korrigierte Rechnung) soll mindestens einmal auf die vorherige Rechnung verwiesen werden (BG-3, Nummer in BT-25).",
    terms: [
      { id: "BT-3", name: "Invoice type code = 384" },
      { id: "BG-3 / BT-25", name: "Preceding invoice reference (vorherige Rechnung)" },
    ],
    causes: [
      "Die Korrekturrechnung wurde ohne Verweis auf die ursprüngliche Rechnungsnummer erstellt.",
    ],
    fix: ["Geben Sie Nummer (und möglichst Datum) der ursprünglichen Rechnung an."],
    xml: {
      wrong: `<cbc:InvoiceTypeCode>384</cbc:InvoiceTypeCode>
<cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>`,
      fixed: `<cbc:InvoiceTypeCode>384</cbc:InvoiceTypeCode>
<cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
+<cac:BillingReference>
+  <cac:InvoiceDocumentReference>
+    <cbc:ID>RE-2026-0041</cbc:ID>
+  </cac:InvoiceDocumentReference>
+</cac:BillingReference>`,
    },
    related: ["br-de-17"],
    updated: U,
  },
  {
    slug: "br-de-22",
    codes: ["BR-DE-22"],
    title: "Doppelte Dateinamen bei Anhängen",
    summary:
      "Wenn eine XRechnung Dateien einbettet (z. B. Stundenzettel oder Lieferschein), muss jeder Anhang einen eigenen Dateinamen haben. Rechnungen ohne eingebettete Anhänge sind von dieser Regel nicht betroffen.",
    terms: [{ id: "BG-24", name: "Additional supporting documents (Anhänge)" }],
    causes: [
      "Mehrere Anhänge wurden mit demselben Namen (z. B. „anhang.pdf“) eingebettet.",
      "Das Rechnungsprogramm vergibt für jeden Anhang automatisch denselben Standardnamen.",
      "Derselbe Anhang wurde versehentlich zweimal hinzugefügt.",
    ],
    fix: [
      "Vergeben Sie eindeutige Dateinamen, z. B. „stundenzettel-november.pdf“ und „lieferschein-0815.pdf“.",
    ],
    xml: {
      wrong: `<cbc:EmbeddedDocumentBinaryObject mimeCode="application/pdf" filename="anhang.pdf">…</cbc:EmbeddedDocumentBinaryObject>
-<cbc:EmbeddedDocumentBinaryObject mimeCode="application/pdf" filename="anhang.pdf">…</cbc:EmbeddedDocumentBinaryObject>`,
      fixed: `<cbc:EmbeddedDocumentBinaryObject mimeCode="application/pdf" filename="anhang.pdf">…</cbc:EmbeddedDocumentBinaryObject>
+<cbc:EmbeddedDocumentBinaryObject mimeCode="application/pdf" filename="lieferschein-0815.pdf">…</cbc:EmbeddedDocumentBinaryObject>`,
    },
    related: ["br-de-21"],
    updated: U,
  },
  {
    slug: "peppol-en16931-r010",
    codes: ["PEPPOL-EN16931-R010", "PEPPOL-EN16931-R020"],
    title: "Elektronische Adresse des Käufers oder Verkäufers fehlt",
    metaTitle: "PEPPOL-EN16931-R010: Elektronische Adresse fehlt",
    summary:
      "Seit XRechnung 3.0 müssen Käufer (BT-49) und Verkäufer (BT-34) je eine elektronische Adresse haben – meist eine E-Mail-Adresse mit dem Schema „EM“. Die englische Meldung lautet „Buyer electronic address MUST be provided“.",
    terms: [
      { id: "BT-49", name: "Buyer electronic address" },
      { id: "BT-34", name: "Seller electronic address" },
    ],
    causes: [
      "Das Programm unterstützt erst XRechnung 2.x, wo die Felder optional waren.",
      "Beim Kunden ist keine E-Mail-Adresse für Rechnungen hinterlegt.",
    ],
    fix: [
      "Hinterlegen Sie für Kunde und eigene Firma eine Rechnungs-E-Mail-Adresse.",
      'Exportieren Sie sie als EndpointID mit schemeID="EM" (oder als Peppol-ID, falls vorhanden).',
    ],
    xml: {
      wrong: `<cac:AccountingCustomerParty>
  <cac:Party>
    <cac:PartyName><cbc:Name>Stadtverwaltung Musterstadt</cbc:Name></cac:PartyName>`,
      fixed: `<cac:AccountingCustomerParty>
  <cac:Party>
+    <cbc:EndpointID schemeID="EM">einkauf@musterstadt.example</cbc:EndpointID>
    <cac:PartyName><cbc:Name>Stadtverwaltung Musterstadt</cbc:Name></cac:PartyName>`,
      note: 'In CII: ram:BuyerTradeParty/ram:URIUniversalCommunication/ram:URIID mit schemeID="EM".',
    },
    related: ["br-de-15", "br-de-2", "peppol-en16931-r001"],
    updated: U,
  },
  {
    slug: "br-co-10",
    codes: ["BR-CO-10"],
    title: "Summe der Positionen stimmt nicht",
    summary:
      "Die Summe aller Positionsbeträge (BT-106) entspricht nicht der Addition der einzelnen Nettobeträge (BT-131). Meist steckt ein Rundungsfehler oder eine nachträglich geänderte Position dahinter.",
    terms: [
      { id: "BT-106", name: "Sum of Invoice line net amount" },
      { id: "BT-131", name: "Invoice line net amount" },
    ],
    causes: [
      "Positionen werden mit mehr als zwei Nachkommastellen berechnet, die Summe aber gerundet.",
      "Rabatte wurden in der Summe, aber nicht in den Positionen berücksichtigt.",
      "Eine Position wurde gelöscht, die Summe aber nicht neu berechnet.",
    ],
    fix: [
      "Runden Sie jeden Positionsbetrag auf zwei Nachkommastellen und addieren Sie erst danach.",
      "Bilden Sie Nachlässe als Positions- oder Belegrabatt korrekt ab.",
    ],
    xml: {
      wrong: `<cac:LegalMonetaryTotal>
-  <cbc:LineExtensionAmount currencyID="EUR">2179.39</cbc:LineExtensionAmount>`,
      fixed: `<cac:LegalMonetaryTotal>
+  <cbc:LineExtensionAmount currencyID="EUR">2179.40</cbc:LineExtensionAmount>`,
      note: "Beispiel: Positionen 1500.00 + 440.00 + 239.40 = 2179.40.",
    },
    related: ["br-co-16", "br-s-08", "br-co-13"],
    updated: U,
  },
  {
    slug: "br-co-16",
    codes: ["BR-CO-16"],
    title: "Zahlbetrag stimmt nicht",
    summary:
      "Der fällige Betrag (BT-115) muss gleich Bruttobetrag (BT-112) minus bereits gezahlt (BT-113) plus Rundung (BT-114) sein. Typisch bei Abschlagsrechnungen oder Anzahlungen.",
    terms: [
      { id: "BT-112", name: "Invoice total amount with VAT" },
      { id: "BT-113", name: "Paid amount" },
      { id: "BT-114", name: "Rounding amount" },
      { id: "BT-115", name: "Amount due for payment" },
    ],
    causes: [
      "Eine Anzahlung wurde vom Zahlbetrag abgezogen, aber nicht als „Paid amount“ angegeben.",
      "Rundung auf 5 Cent ohne Angabe des Rundungsbetrags.",
    ],
    fix: [
      "Geben Sie Anzahlungen in BT-113 und Rundungen in BT-114 an, sodass die Rechnung aufgeht.",
    ],
    xml: {
      wrong: `<cbc:TaxInclusiveAmount currencyID="EUR">2593.49</cbc:TaxInclusiveAmount>
-<cbc:PayableAmount currencyID="EUR">1593.49</cbc:PayableAmount>`,
      fixed: `<cbc:TaxInclusiveAmount currencyID="EUR">2593.49</cbc:TaxInclusiveAmount>
+<cbc:PrepaidAmount currencyID="EUR">1000.00</cbc:PrepaidAmount>
+<cbc:PayableAmount currencyID="EUR">1593.49</cbc:PayableAmount>`,
    },
    related: ["br-co-10", "br-co-15", "br-co-13"],
    updated: U,
  },
  {
    slug: "br-co-15",
    codes: ["BR-CO-15", "BR-CO-14"],
    title: "Umsatzsteuer-Gesamtbetrag oder Bruttosumme stimmt nicht",
    metaTitle: "BR-CO-15: Brutto und Umsatzsteuer stimmen nicht",
    summary:
      "Der Umsatzsteuer-Gesamtbetrag (BT-110) muss der Summe der Steuerbeträge je Kategorie (BT-117) entsprechen, und der Bruttobetrag (BT-112) muss Netto (BT-109) plus Umsatzsteuer (BT-110) sein.",
    terms: [
      { id: "BT-109", name: "Invoice total amount without VAT" },
      { id: "BT-110", name: "Invoice total VAT amount" },
      { id: "BT-112", name: "Invoice total amount with VAT" },
      { id: "BT-117", name: "VAT category tax amount" },
    ],
    causes: [
      "Steuer pro Position gerundet und anschließend summiert statt pro Steuersatz berechnet.",
      "Ein Steuersatz fehlt in der Aufschlüsselung.",
    ],
    fix: [
      "Berechnen Sie die Umsatzsteuer je Steuersatz auf die Summe der Nettobeträge und runden Sie dann.",
      "Prüfen Sie, dass Netto + Steuer exakt den Bruttobetrag ergibt.",
    ],
    xml: {
      wrong: `<cbc:TaxExclusiveAmount currencyID="EUR">2179.40</cbc:TaxExclusiveAmount>
-<cbc:TaxInclusiveAmount currencyID="EUR">2593.50</cbc:TaxInclusiveAmount>`,
      fixed: `<cbc:TaxExclusiveAmount currencyID="EUR">2179.40</cbc:TaxExclusiveAmount>
+<cbc:TaxInclusiveAmount currencyID="EUR">2593.49</cbc:TaxInclusiveAmount>`,
      note: "2179.40 € + 414.09 € USt (19 %) = 2593.49 €.",
    },
    related: ["br-s-08", "br-co-16", "br-co-10", "br-co-17"],
    updated: U,
  },
  {
    slug: "br-s-08",
    codes: ["BR-S-08", "BR-S-09"],
    title: "Umsatzsteuer beim Normalsatz falsch berechnet",
    summary:
      "Für jeden Normalsatz (Kategorie S) muss die Bemessungsgrundlage (BT-116) der Summe der zugehörigen Positionen, Nachlässe und Zuschläge entsprechen, und der Steuerbetrag (BT-117) muss Bemessungsgrundlage × Steuersatz sein.",
    terms: [
      { id: "BT-116", name: "VAT category taxable amount" },
      { id: "BT-117", name: "VAT category tax amount" },
      { id: "BT-119", name: "VAT category rate" },
    ],
    causes: [
      "Positionen mit 7 % und 19 % wurden in einer Zeile zusammengefasst.",
      "Ein Belegrabatt wurde nicht dem richtigen Steuersatz zugeordnet.",
      "Rundungsdifferenz durch Steuerberechnung je Position.",
    ],
    fix: [
      "Legen Sie für jeden Steuersatz eine eigene Zeile in der Aufschlüsselung an.",
      "Ordnen Sie Rabatte und Zuschläge einem Steuersatz zu.",
      "Berechnen Sie die Steuer je Satz: Bemessungsgrundlage × Satz, kaufmännisch gerundet.",
    ],
    xml: {
      wrong: `<cac:TaxSubtotal>
  <cbc:TaxableAmount currencyID="EUR">2179.40</cbc:TaxableAmount>
-  <cbc:TaxAmount currencyID="EUR">414.10</cbc:TaxAmount>`,
      fixed: `<cac:TaxSubtotal>
  <cbc:TaxableAmount currencyID="EUR">2179.40</cbc:TaxableAmount>
+  <cbc:TaxAmount currencyID="EUR">414.09</cbc:TaxAmount>`,
    },
    related: ["br-co-15", "br-de-14", "br-co-04", "br-s-01"],
    updated: U,
  },
  {
    slug: "br-e-10",
    codes: ["BR-E-10", "BR-AE-10"],
    title: "Befreiungsgrund fehlt (steuerfrei oder Reverse-Charge)",
    metaTitle: "BR-E-10: Befreiungsgrund der Umsatzsteuer fehlt",
    summary:
      "Bei steuerbefreiten Umsätzen (Kategorie E) und bei Reverse-Charge (Kategorie AE) muss die Umsatzsteuer-Aufschlüsselung einen Befreiungsgrund enthalten – als Code (BT-121) oder Text (BT-120).",
    terms: [
      { id: "BT-118", name: "VAT category code (E / AE)" },
      { id: "BT-120", name: "VAT exemption reason text" },
      { id: "BT-121", name: "VAT exemption reason code" },
    ],
    causes: [
      "Kleinunternehmer-Rechnung ohne Hinweis auf § 19 UStG im strukturierten Teil.",
      "Reverse-Charge-Rechnung, bei der der Hinweis nur im Freitext steht.",
    ],
    fix: [
      "Bei Kleinunternehmern: Befreiungsgrund als Text, z. B. „Kein Ausweis von Umsatzsteuer, da Kleinunternehmer gemäß § 19 UStG“.",
      "Bei Reverse-Charge: Code VATEX-EU-AE oder den Text „Reverse charge“ (Steuerschuldnerschaft des Leistungsempfängers).",
    ],
    xml: {
      wrong: `<cac:TaxCategory>
  <cbc:ID>E</cbc:ID>
  <cbc:Percent>0</cbc:Percent>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:TaxCategory>`,
      fixed: `<cac:TaxCategory>
  <cbc:ID>E</cbc:ID>
  <cbc:Percent>0</cbc:Percent>
+  <cbc:TaxExemptionReason>Kein Ausweis von Umsatzsteuer, da Kleinunternehmer gemäß § 19 UStG</cbc:TaxExemptionReason>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:TaxCategory>`,
    },
    related: ["br-de-14", "br-s-08", "br-co-04", "br-s-01"],
    updated: U,
  },
  {
    slug: "br-co-09",
    codes: ["BR-CO-09"],
    title: "USt-IdNr. ohne Ländercode",
    summary:
      "Umsatzsteuer-Identifikationsnummern (BT-31, BT-48, BT-63) müssen mit dem zweistelligen Ländercode beginnen, in Deutschland also mit „DE“. Die Steuernummer gehört nicht in dieses Feld.",
    terms: [
      { id: "BT-31", name: "Seller VAT identifier" },
      { id: "BT-48", name: "Buyer VAT identifier" },
    ],
    causes: [
      "USt-IdNr. ohne „DE“ erfasst (nur die 9 Ziffern).",
      "Die Steuernummer (z. B. 12/345/67890) wurde als USt-IdNr. exportiert.",
    ],
    fix: [
      "Tragen Sie die USt-IdNr. vollständig ein: DE + 9 Ziffern.",
      "Exportieren Sie die Steuernummer separat als Steuernummer (nicht mit TaxScheme „VAT“).",
    ],
    xml: {
      wrong: `<cac:PartyTaxScheme>
-  <cbc:CompanyID>123456789</cbc:CompanyID>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:PartyTaxScheme>`,
      fixed: `<cac:PartyTaxScheme>
+  <cbc:CompanyID>DE123456789</cbc:CompanyID>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:PartyTaxScheme>`,
    },
    related: ["br-de-16", "br-co-26", "br-cl-14"],
    updated: U,
  },
  {
    slug: "br-co-13",
    codes: ["BR-CO-13", "BR-CO-11", "BR-CO-12"],
    title: "Nettosumme (BT-109) stimmt nicht mit den Positionen überein",
    metaTitle: "BR-CO-13: Nettosumme stimmt nicht – Ursache & Lösung",
    summary:
      "Der Gesamtbetrag ohne Umsatzsteuer (BT-109) muss genau der Summe aller Positions-Nettobeträge entsprechen, abzüglich Nachlässen und zuzüglich Zuschlägen auf Dokumentebene. Schon ein Cent Abweichung löst den Fehler aus.",
    terms: [
      { id: "BT-106", name: "Sum of Invoice line net amount (Summe der Positionen)" },
      { id: "BT-107", name: "Sum of allowances on document level (Nachlässe)" },
      { id: "BT-108", name: "Sum of charges on document level (Zuschläge)" },
      { id: "BT-109", name: "Invoice total amount without VAT (Gesamtbetrag netto)" },
    ],
    causes: [
      "Das Rechnungsprogramm rundet pro Position anders, als es die Summe bildet (z. B. 3 × 33,33 € ergibt 99,99 €, nicht 100,00 €).",
      "Ein Rabatt oder Zuschlag auf Dokumentebene wurde im Gesamtbetrag berücksichtigt, aber nicht als Nachlass/Zuschlag (BT-107/BT-108) ausgewiesen.",
      "Der Betrag wurde von Hand angepasst, nachdem die Positionen erzeugt wurden.",
    ],
    fix: [
      "Rechnen Sie die Positionssummen nach: Summe der Nettobeträge − Nachlässe + Zuschläge muss BT-109 ergeben.",
      "Weisen Sie Rabatte und Zuschläge auf Dokumentebene als eigene Nachlass-/Zuschlagsangabe aus, statt sie nur im Betrag zu verstecken.",
      "Lassen Sie das Programm die Summen neu berechnen und erzeugen Sie die Rechnung erneut.",
    ],
    xml: {
      wrong: `<cac:LegalMonetaryTotal>
  <cbc:LineExtensionAmount currencyID="EUR">99.99</cbc:LineExtensionAmount>
-  <cbc:TaxExclusiveAmount currencyID="EUR">100.00</cbc:TaxExclusiveAmount>
  <cbc:TaxInclusiveAmount currencyID="EUR">119.00</cbc:TaxInclusiveAmount>`,
      fixed: `<cac:LegalMonetaryTotal>
  <cbc:LineExtensionAmount currencyID="EUR">99.99</cbc:LineExtensionAmount>
+  <cbc:TaxExclusiveAmount currencyID="EUR">99.99</cbc:TaxExclusiveAmount>
  <cbc:TaxInclusiveAmount currencyID="EUR">118.99</cbc:TaxInclusiveAmount>`,
      note: "In CII entspricht BT-109 ram:TaxBasisTotalAmount und BT-106 ram:LineTotalAmount.",
    },
    related: ["br-co-15", "br-co-16", "br-co-10"],
    updated: U,
  },
  {
    slug: "br-co-17",
    codes: ["BR-CO-17"],
    title: "Umsatzsteuerbetrag passt nicht zu Bemessungsgrundlage und Steuersatz",
    metaTitle: "BR-CO-17: USt-Betrag falsch berechnet – Lösung",
    summary:
      "Der Steuerbetrag je Kategorie (BT-117) muss der Bemessungsgrundlage (BT-116) mal Steuersatz (BT-119) geteilt durch 100 entsprechen, auf zwei Nachkommastellen gerundet.",
    terms: [
      { id: "BT-116", name: "VAT category taxable amount (Bemessungsgrundlage)" },
      { id: "BT-117", name: "VAT category tax amount (Steuerbetrag)" },
      { id: "BT-119", name: "VAT category rate (Steuersatz)" },
    ],
    causes: [
      "Der Steuersatz wurde als Faktor (0,19) statt als Prozentzahl (19) übertragen.",
      "Der Steuerbetrag wurde pro Position gerundet und aufsummiert, statt einmal je Kategorie berechnet.",
      "Bei 0 % Steuer steht trotzdem ein Betrag ungleich 0 im Steuerbetrag.",
    ],
    fix: [
      "Rechnen Sie nach: Bemessungsgrundlage × Steuersatz ÷ 100, gerundet auf zwei Stellen.",
      "Tragen Sie den Satz in Prozent ein (19, nicht 0.19).",
      "Berechnen Sie den Steuerbetrag je Steuerkategorie aus der Summe der Bemessungsgrundlagen, nicht aus Einzelpositionen.",
    ],
    xml: {
      wrong: `<cac:TaxSubtotal>
  <cbc:TaxableAmount currencyID="EUR">250.00</cbc:TaxableAmount>
-  <cbc:TaxAmount currencyID="EUR">4.75</cbc:TaxAmount>
  <cac:TaxCategory>
    <cbc:ID>S</cbc:ID>
    <cbc:Percent>19</cbc:Percent>`,
      fixed: `<cac:TaxSubtotal>
  <cbc:TaxableAmount currencyID="EUR">250.00</cbc:TaxableAmount>
+  <cbc:TaxAmount currencyID="EUR">47.50</cbc:TaxAmount>
  <cac:TaxCategory>
    <cbc:ID>S</cbc:ID>
    <cbc:Percent>19</cbc:Percent>`,
      note: "In CII: ram:CalculatedAmount (BT-117), ram:BasisAmount (BT-116) und ram:RateApplicablePercent (BT-119).",
    },
    related: ["br-co-15", "br-s-08", "br-co-13"],
    updated: U,
  },
  {
    slug: "br-co-04",
    codes: ["BR-CO-04", "BR-CO-18"],
    title: "Umsatzsteuerkategorie je Position oder Steueraufschlüsselung fehlt",
    metaTitle: "BR-CO-04: USt-Kategorie fehlt – Ursache & Lösung",
    summary:
      "Jede Rechnungsposition braucht eine Umsatzsteuerkategorie (BT-151), und die Rechnung mindestens eine Steueraufschlüsselung (BG-23). Fehlt eine davon, ist die Rechnung nicht EN-16931-konform.",
    terms: [
      { id: "BT-151", name: "Invoiced item VAT category code (Steuerkategorie der Position)" },
      { id: "BG-23", name: "VAT breakdown (Steueraufschlüsselung)" },
    ],
    causes: [
      "Eine Position (z. B. Versandkosten oder Rabattzeile) wurde ohne Steuerkategorie exportiert.",
      "Das Programm lässt die Steueraufschlüsselung weg, wenn der Gesamtsteuerbetrag 0 € beträgt.",
      "Das Steuerschema „VAT“ fehlt im Element, sodass die Kategorie nicht erkannt wird.",
    ],
    fix: [
      "Weisen Sie jeder Position eine Steuerkategorie zu (S = Regelsteuersatz, Z = 0 %, E = befreit, AE = Reverse Charge).",
      "Stellen Sie sicher, dass die Rechnung mindestens eine Steueraufschlüsselung enthält – auch bei 0 % Steuer.",
      "Prüfen Sie, dass das Steuerschema „VAT“ angegeben ist.",
    ],
    xml: {
      wrong: `<cac:Item>
  <cbc:Name>Beratung</cbc:Name>
-  <!-- ClassifiedTaxCategory fehlt -->
</cac:Item>`,
      fixed: `<cac:Item>
  <cbc:Name>Beratung</cbc:Name>
+  <cac:ClassifiedTaxCategory>
+    <cbc:ID>S</cbc:ID>
+    <cbc:Percent>19</cbc:Percent>
+    <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
+  </cac:ClassifiedTaxCategory>
</cac:Item>`,
    },
    related: ["br-s-08", "br-e-10", "br-co-17", "br-cl-23"],
    updated: U,
  },
  {
    slug: "br-cl-23",
    codes: ["BR-CL-23"],
    title: "Ungültige Mengeneinheit (unitCode)",
    metaTitle: "BR-CL-23: Ungültige Mengeneinheit – Lösung",
    summary:
      "Die Mengeneinheit einer Position (BT-130) muss ein Code aus der UN/ECE-Empfehlung 20 sein, zum Beispiel C62 oder HUR. Freitext wie „Stk“ oder „Std.“ ist nicht erlaubt.",
    terms: [{ id: "BT-130", name: "Invoiced quantity unit of measure code (Mengeneinheit)" }],
    causes: [
      "Das Rechnungsprogramm schreibt die Einheit aus dem Artikelstamm unverändert (z. B. „Stk“, „Std“, „St.“) statt eines Codes.",
      "Die Einheit wurde klein geschrieben oder mit Leerzeichen eingetragen.",
      "Eine frei definierte Einheit (z. B. „Pauschale“) hat keinen Code zugeordnet.",
    ],
    fix: [
      "Ordnen Sie jeder Einheit im Rechnungsprogramm den passenden UN/ECE-Code zu: Stück C62 (oder H87), Stunde HUR, Tag DAY, Kilogramm KGM, Meter MTR, Liter LTR.",
      "Für Pauschalen und sonstige Leistungen ohne eigene Einheit nutzen Sie C62 („Einheit“).",
      "Erzeugen Sie die Rechnung neu und prüfen Sie sie erneut.",
    ],
    xml: {
      wrong: `<cac:InvoiceLine>
  <cbc:ID>1</cbc:ID>
-  <cbc:InvoicedQuantity unitCode="Stk">10</cbc:InvoicedQuantity>
</cac:InvoiceLine>`,
      fixed: `<cac:InvoiceLine>
  <cbc:ID>1</cbc:ID>
+  <cbc:InvoicedQuantity unitCode="C62">10</cbc:InvoicedQuantity>
</cac:InvoiceLine>`,
      note: "In CII steht die Einheit im Attribut unitCode von ram:BilledQuantity.",
    },
    related: ["br-co-04", "br-co-13"],
    updated: U,
  },
  {
    slug: "br-cl-14",
    codes: ["BR-CL-14", "BR-CL-04", "BR-CL-03"],
    title: "Ungültiger Länder- oder Währungscode",
    metaTitle: "BR-CL-14: Ungültiger Ländercode – Lösung",
    summary:
      "Länder müssen als zweistelliger ISO-3166-1-Code angegeben werden (DE, AT, FR), Währungen als dreistelliger ISO-4217-Code (EUR, CHF). „Deutschland“, „D“, „DEU“ oder „€“ sind ungültig.",
    terms: [
      { id: "BT-40", name: "Seller country code (Land des Verkäufers)" },
      { id: "BT-55", name: "Buyer country code (Land des Käufers)" },
      { id: "BT-5", name: "Invoice currency code (Währung)" },
    ],
    causes: [
      "Im Kundenstamm steht der Ländername oder ein Kfz-Kennzeichen („D“) statt des ISO-Codes.",
      "Es wurde der dreistellige Code „DEU“ verwendet; verlangt ist der zweistellige „DE“.",
      "Als Währung wurde das Symbol „€“ statt „EUR“ übertragen.",
    ],
    fix: [
      "Hinterlegen Sie beim Verkäufer und Käufer den zweistelligen Ländercode in Großbuchstaben.",
      "Setzen Sie die Währung auf den dreistelligen Code, in Deutschland also EUR.",
      "Prüfen Sie auch Lieferadressen: Auch dort gilt der Zwei-Buchstaben-Code.",
    ],
    xml: {
      wrong: `<cac:PostalAddress>
  <cbc:CityName>Berlin</cbc:CityName>
  <cac:Country>
-    <cbc:IdentificationCode>Deutschland</cbc:IdentificationCode>
  </cac:Country>
</cac:PostalAddress>`,
      fixed: `<cac:PostalAddress>
  <cbc:CityName>Berlin</cbc:CityName>
  <cac:Country>
+    <cbc:IdentificationCode>DE</cbc:IdentificationCode>
  </cac:Country>
</cac:PostalAddress>`,
      note: "Die Währung steht in UBL in cbc:DocumentCurrencyCode, in CII in ram:InvoiceCurrencyCode.",
    },
    related: ["br-co-09", "br-de-3"],
    updated: U,
  },
  {
    slug: "br-co-26",
    codes: ["BR-CO-26"],
    title: "Keine Kennung des Verkäufers",
    metaTitle: "BR-CO-26: Verkäuferkennung fehlt – Lösung",
    summary:
      "Damit der Empfänger den Verkäufer automatisch zuordnen kann, muss mindestens eine Kennung vorhanden sein: die Verkäuferkennung (BT-29), die Registerkennung (BT-30) oder die USt-IdNr. (BT-31).",
    terms: [
      { id: "BT-29", name: "Seller identifier (Verkäuferkennung)" },
      { id: "BT-30", name: "Seller legal registration identifier (Registerkennung)" },
      { id: "BT-31", name: "Seller VAT identifier (USt-IdNr.)" },
    ],
    causes: [
      "Im Stammdatensatz des Verkäufers sind USt-IdNr. und Handelsregisternummer leer.",
      "Die USt-IdNr. wurde exportiert, aber ohne das Steuerschema „VAT“.",
      "Es wurde nur die Steuernummer übertragen; sie zählt hier nicht.",
    ],
    fix: [
      "Hinterlegen Sie Ihre USt-IdNr. (DE + 9 Ziffern) im Rechnungsprogramm.",
      "Alternativ tragen Sie eine Registerkennung ein, etwa die Handelsregisternummer.",
      "Stellen Sie sicher, dass die USt-IdNr. mit dem Steuerschema „VAT“ ausgegeben wird.",
    ],
    xml: {
      wrong: `<cac:AccountingSupplierParty>
  <cac:Party>
-    <!-- keine USt-IdNr., keine Registerkennung -->
    <cac:PartyLegalEntity>
      <cbc:RegistrationName>Muster GmbH</cbc:RegistrationName>`,
      fixed: `<cac:AccountingSupplierParty>
  <cac:Party>
+    <cac:PartyTaxScheme>
+      <cbc:CompanyID>DE123456789</cbc:CompanyID>
+      <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
+    </cac:PartyTaxScheme>
    <cac:PartyLegalEntity>
      <cbc:RegistrationName>Muster GmbH</cbc:RegistrationName>`,
    },
    related: ["br-co-09", "br-s-08"],
    updated: U,
  },
  {
    slug: "peppol-en16931-r001",
    codes: ["PEPPOL-EN16931-R001"],
    title: "Prozesskennung (ProfileID) fehlt",
    metaTitle: "PEPPOL-EN16931-R001: Prozesskennung fehlt",
    summary:
      "Die Rechnung enthält keine Geschäftsprozesskennung (BT-23). Bei Peppol BIS Billing 3.0 und in der XRechnung steht dort ein fester Wert im Element ProfileID.",
    terms: [{ id: "BT-23", name: "Business process type (Geschäftsprozess)" }],
    causes: [
      "Das Rechnungsprogramm erzeugt eine reine EN-16931-Rechnung ohne die Peppol-Angaben.",
      "Das Element wurde beim Anpassen der Vorlage entfernt oder leer gelassen.",
    ],
    fix: [
      "Tragen Sie die Prozesskennung ein: urn:fdc:peppol.eu:2017:poacc:billing:01:1.0.",
      "Prüfen Sie, ob Ihr Programm ein Peppol- oder XRechnung-Profil anbietet, und wählen Sie dieses.",
      "Erzeugen Sie die Rechnung neu.",
    ],
    xml: {
      wrong: `<cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
-<!-- ProfileID fehlt -->
<cbc:ID>RE-2026-0042</cbc:ID>`,
      fixed: `<cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
+<cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
<cbc:ID>RE-2026-0042</cbc:ID>`,
      note: "In CII steht der Wert in ram:BusinessProcessSpecifiedDocumentContextParameter/ram:ID.",
    },
    related: ["br-de-21", "peppol-en16931-r010"],
    updated: U,
  },
  {
    slug: "br-s-01",
    codes: ["BR-S-01", "BR-S-02", "BR-S-05"],
    title: "Regelsteuersatz (Kategorie S) falsch oder unvollständig",
    metaTitle: "BR-S-01 / BR-S-05: Kategorie S falsch – Lösung",
    summary:
      "Positionen mit der Steuerkategorie S (Regelsteuersatz) brauchen einen Steuersatz größer als 0, eine passende Zeile in der Steueraufschlüsselung und eine Steuerkennung des Verkäufers.",
    terms: [
      { id: "BT-151", name: "Invoiced item VAT category code (Kategorie der Position)" },
      { id: "BT-152", name: "Invoiced item VAT rate (Steuersatz der Position)" },
      { id: "BT-118", name: "VAT category code (Kategorie der Aufschlüsselung)" },
    ],
    causes: [
      "Eine Position steht auf Kategorie S, hat aber den Steuersatz 0 (BR-S-05) – dann gehört sie in die Kategorie Z oder E.",
      "Die Steueraufschlüsselung enthält keine Zeile mit Kategorie S, obwohl Positionen sie nutzen (BR-S-01).",
      "Die USt-IdNr. oder Steuerkennung des Verkäufers fehlt (BR-S-02).",
    ],
    fix: [
      "Positionen ohne Steuer auf Z (0 %) oder E (befreit) umstellen; S ist nur für Sätze über 0 %.",
      "Je verwendeter Kategorie genau eine Zeile in der Steueraufschlüsselung ausgeben.",
      "USt-IdNr. des Verkäufers (BT-31) hinterlegen.",
    ],
    xml: {
      wrong: `<cac:ClassifiedTaxCategory>
  <cbc:ID>S</cbc:ID>
-  <cbc:Percent>0</cbc:Percent>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:ClassifiedTaxCategory>`,
      fixed: `<cac:ClassifiedTaxCategory>
  <cbc:ID>S</cbc:ID>
+  <cbc:Percent>19</cbc:Percent>
  <cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme>
</cac:ClassifiedTaxCategory>`,
      note: "Für steuerfreie Positionen verwenden Sie stattdessen die Kategorie Z oder E mit Befreiungsgrund.",
    },
    related: ["br-co-04", "br-co-17", "br-e-10"],
    updated: U,
  },
];

export const getErrorPage = (slug: string) => ERROR_PAGES.find((p) => p.slug === slug);
