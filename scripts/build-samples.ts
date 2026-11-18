// Generates the downloadable sample e-invoices in public/samples (fictional data).
// Run: npm run samples   (bundled with esbuild, then executed with Node)
import fs from "node:fs";
import path from "node:path";
import { InvoiceService } from "@e-invoice-eu/core";
import de from "../messages/de.json";
import { readInvoiceXml } from "../src/lib/einvoice/read";
import { renderInvoicePdf } from "../src/lib/einvoice/render-pdf";

const OUT = path.resolve("public/samples");
fs.mkdirSync(OUT, { recursive: true });

const amt = (key: string, v: string) => ({ [key]: v, [`${key}@currencyID`]: "EUR" });
const vat = (id: string, percent: string) => ({
  "cbc:ID": id,
  "cbc:Percent": percent,
  "cac:TaxScheme": { "cbc:ID": "VAT" },
});

const lines = [
  ["Innenanstrich Büroräume, 2-fach, Dispersionsfarbe weiß", "120", "MTK", "12.50", "1500.00"],
  ["Spachtel- und Ausbesserungsarbeiten", "8", "HUR", "55.00", "440.00"],
  ["Material: Dispersionsfarbe 12,5 l", "6", "C62", "39.90", "239.40"],
] as const;

// Internal format of @e-invoice-eu/core (UBL-shaped). CustomizationID is set by the library.
const invoice = {
  "ubl:Invoice": {
    "cbc:ID": "RE-2026-0042",
    "cbc:IssueDate": "2026-11-16",
    "cbc:DueDate": "2026-11-30",
    "cbc:InvoiceTypeCode": "380",
    "cbc:Note": ["Vielen Dank für Ihren Auftrag. Fiktive Beispielrechnung von E-Rechnungslupe."],
    "cbc:DocumentCurrencyCode": "EUR",
    "cbc:BuyerReference": "04011000-12345-03",
    "cac:InvoicePeriod": { "cbc:StartDate": "2026-11-02", "cbc:EndDate": "2026-11-06" },
    "cac:OrderReference": { "cbc:ID": "B-77810" },
    "cac:AccountingSupplierParty": {
      "cac:Party": {
        "cbc:EndpointID": "rechnung@malerei-sonnenschein.example",
        "cbc:EndpointID@schemeID": "EM",
        "cac:PartyName": { "cbc:Name": "Malerei Sonnenschein" },
        "cac:PostalAddress": {
          "cbc:StreetName": "Farbweg 12",
          "cbc:CityName": "Berlin",
          "cbc:PostalZone": "10115",
          "cac:Country": { "cbc:IdentificationCode": "DE" },
        },
        "cac:PartyTaxScheme": [
          { "cbc:CompanyID": "DE123456789", "cac:TaxScheme": { "cbc:ID": "VAT" } },
        ],
        "cac:PartyLegalEntity": {
          "cbc:RegistrationName": "Malerei Sonnenschein GmbH",
          "cbc:CompanyID": "HRB 123456 B",
        },
        "cac:Contact": {
          "cbc:Name": "Erika Muster",
          "cbc:Telephone": "+49 30 1234567",
          "cbc:ElectronicMail": "erika.muster@malerei-sonnenschein.example",
        },
      },
    },
    "cac:AccountingCustomerParty": {
      "cac:Party": {
        "cbc:EndpointID": "einkauf@musterstadt.example",
        "cbc:EndpointID@schemeID": "EM",
        "cac:PartyName": { "cbc:Name": "Stadtverwaltung Musterstadt" },
        "cac:PostalAddress": {
          "cbc:StreetName": "Rathausplatz 1",
          "cbc:CityName": "Musterstadt",
          "cbc:PostalZone": "12345",
          "cac:Country": { "cbc:IdentificationCode": "DE" },
        },
        "cac:PartyLegalEntity": { "cbc:RegistrationName": "Stadtverwaltung Musterstadt" },
      },
    },
    "cac:PaymentMeans": [
      {
        "cbc:PaymentMeansCode": "58",
        "cbc:PaymentID": "RE-2026-0042",
        "cac:PayeeFinancialAccount": {
          "cbc:ID": "DE02120300000000202051",
          "cbc:Name": "Malerei Sonnenschein GmbH",
          "cac:FinancialInstitutionBranch": { "cbc:ID": "BYLADEM1001" },
        },
      },
    ],
    "cac:PaymentTerms": { "cbc:Note": "Zahlbar innerhalb von 14 Tagen ohne Abzug." },
    "cac:TaxTotal": [
      {
        ...amt("cbc:TaxAmount", "414.09"),
        "cac:TaxSubtotal": [
          {
            ...amt("cbc:TaxableAmount", "2179.40"),
            ...amt("cbc:TaxAmount", "414.09"),
            "cac:TaxCategory": vat("S", "19"),
          },
        ],
      },
    ],
    "cac:LegalMonetaryTotal": {
      ...amt("cbc:LineExtensionAmount", "2179.40"),
      ...amt("cbc:TaxExclusiveAmount", "2179.40"),
      ...amt("cbc:TaxInclusiveAmount", "2593.49"),
      ...amt("cbc:PayableAmount", "2593.49"),
    },
    "cac:InvoiceLine": lines.map(([name, qty, unit, price, total], i) => ({
      "cbc:ID": String(i + 1),
      "cbc:InvoicedQuantity": qty,
      "cbc:InvoicedQuantity@unitCode": unit,
      ...amt("cbc:LineExtensionAmount", total),
      "cac:Item": { "cbc:Name": name, "cac:ClassifiedTaxCategory": vat("S", "19") },
      "cac:Price": amt("cbc:PriceAmount", price),
    })),
  },
};

const svc = new InvoiceService(console);
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const data = invoice as any;

const cii = (await svc.generate(data, { format: "XRECHNUNG-CII", lang: "de-de" })) as string;
const ubl = (await svc.generate(data, { format: "XRECHNUNG-UBL", lang: "de-de" })) as string;
fs.writeFileSync(path.join(OUT, "beispiel-xrechnung-cii.xml"), cii);
fs.writeFileSync(path.join(OUT, "beispiel-xrechnung-ubl.xml"), ubl);

// ZUGFeRD: our own readable rendering as the visual part, XML embedded by the library.
const parsed = readInvoiceXml(new TextEncoder().encode(cii));
const visual = await renderInvoicePdf(parsed, {
  locale: "de",
  labels: de.viewer.invoice,
  vatCategories: de.viewer.vatCategories,
  footer: "Fiktive Beispielrechnung – erstellt mit E-Rechnungslupe.",
});
const zugferd = await svc.generate(data, {
  format: "Factur-X-EN16931",
  lang: "de-de",
  pdf: { buffer: visual, filename: "beispiel.pdf", mimetype: "application/pdf" },
});
fs.writeFileSync(path.join(OUT, "beispiel-zugferd.pdf"), zugferd);
console.log("samples written to", OUT);
