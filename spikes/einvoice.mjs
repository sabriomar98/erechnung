// Spike: (a) generate XRechnung CII + Factur-X/ZUGFeRD with @e-invoice-eu/core,
// (b) parse UBL + CII into one normalized shape, (c) extract embedded XML from the PDF.
// Usage: node spikes/einvoice.mjs <invoice.json> <out-dir> [ubl.xml]
import fs from "node:fs";
import path from "node:path";
import { InvoiceService } from "@e-invoice-eu/core";
import {
  PDFDocument,
  StandardFonts,
  PDFName,
  PDFDict,
  PDFArray,
  PDFRawStream,
  decodePDFRawStream,
} from "pdf-lib";
import { XMLParser } from "fast-xml-parser";

const [jsonPath, outDir, ublPath] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });
const data = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
// XRechnung needs a Leitweg-ID / buyer reference and a CustomizationID; the lib sets the latter per format.
const svc = new InvoiceService(console);

// (a1) XRechnung CII
const xr = await svc.generate(data, { format: "XRECHNUNG-CII", lang: "de-de" });
fs.writeFileSync(path.join(outDir, "xrechnung-cii.xml"), xr);
// (a1b) XRechnung UBL
fs.writeFileSync(
  path.join(outDir, "xrechnung-ubl.xml"),
  await svc.generate(data, { format: "XRECHNUNG-UBL", lang: "de-de" }),
);

// (a2) Factur-X EN16931: we draw the human-readable PDF ourselves (no LibreOffice in the browser).
const visual = await PDFDocument.create();
const page = visual.addPage([595, 842]);
const font = await visual.embedFont(StandardFonts.Helvetica);
page.drawText("Rechnung 1234567890 (Spike)", { x: 50, y: 780, size: 18, font });
const pdfBytes = await visual.save();
const fx = await svc.generate(data, {
  format: "Factur-X-EN16931",
  lang: "de-de",
  pdf: { buffer: pdfBytes, filename: "invoice.pdf", mimetype: "application/pdf" },
});
fs.writeFileSync(path.join(outDir, "zugferd-en16931.pdf"), fx);

// (c) extract embedded XML from PDF (EmbeddedFiles name tree + /AF fallback)
async function extractXml(bytes) {
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  const names = doc.catalog.lookupMaybe(PDFName.of("Names"), PDFDict);
  const ef = names?.lookupMaybe(PDFName.of("EmbeddedFiles"), PDFDict);
  const found = [];
  const walk = (node) => {
    const arr = node.lookupMaybe(PDFName.of("Names"), PDFArray);
    if (arr)
      for (let i = 0; i < arr.size(); i += 2) {
        const name = arr.lookup(i).decodeText?.() ?? String(arr.lookup(i));
        const spec = arr.lookup(i + 1, PDFDict);
        const efd = spec.lookup(PDFName.of("EF"), PDFDict);
        const stream = efd.lookup(PDFName.of("F"), PDFRawStream);
        found.push({ name, xml: new TextDecoder().decode(decodePDFRawStream(stream).decode()) });
      }
    const kids = node.lookupMaybe(PDFName.of("Kids"), PDFArray);
    if (kids) for (let i = 0; i < kids.size(); i++) walk(kids.lookup(i, PDFDict));
  };
  if (ef) walk(ef);
  return found;
}
const embedded = await extractXml(fs.readFileSync(path.join(outDir, "zugferd-en16931.pdf")));
console.log(
  "(c) embedded files:",
  embedded.map((e) => `${e.name} ${e.xml.length}B`),
);
fs.writeFileSync(path.join(outDir, "zugferd-extracted.xml"), embedded[0].xml);

// (b) parse UBL + CII -> normalized summary. removeNSPrefix keeps it prefix-agnostic.
// processEntities:false + no DTD handling => no entity expansion (XXE-safe; fast-xml-parser never fetches).
const parser = new XMLParser({
  ignoreAttributes: false,
  removeNSPrefix: true,
  processEntities: false,
  parseTagValue: false,
  isArray: (n) =>
    [
      "InvoiceLine",
      "CreditNoteLine",
      "IncludedSupplyChainTradeLineItem",
      "TaxSubtotal",
      "ApplicableTradeTax",
    ].includes(n),
});
const t = (v) => (v == null ? undefined : typeof v === "object" ? v["#text"] : v);
function normalize(xml) {
  const d = parser.parse(xml);
  if (d.CrossIndustryInvoice) {
    const tx = d.CrossIndustryInvoice.SupplyChainTradeTransaction;
    const ag = tx.ApplicableHeaderTradeAgreement;
    const st = tx.ApplicableHeaderTradeSettlement;
    return {
      syntax: "CII",
      profile: t(
        d.CrossIndustryInvoice.ExchangedDocumentContext.GuidelineSpecifiedDocumentContextParameter
          .ID,
      ),
      number: t(d.CrossIndustryInvoice.ExchangedDocument.ID),
      seller: t(ag.SellerTradeParty.Name),
      buyer: t(ag.BuyerTradeParty.Name),
      leitwegId: t(ag.BuyerReference),
      lines: tx.IncludedSupplyChainTradeLineItem.length,
      grandTotal: t(st.SpecifiedTradeSettlementHeaderMonetarySummation.GrandTotalAmount),
      due: t(st.SpecifiedTradeSettlementHeaderMonetarySummation.DuePayableAmount),
    };
  }
  const root = d.Invoice ?? d.CreditNote;
  return {
    syntax: "UBL",
    profile: t(root.CustomizationID),
    number: t(root.ID),
    seller: t(
      root.AccountingSupplierParty.Party.PartyName?.Name ??
        root.AccountingSupplierParty.Party.PartyLegalEntity?.RegistrationName,
    ),
    buyer: t(
      root.AccountingCustomerParty.Party.PartyName?.Name ??
        root.AccountingCustomerParty.Party.PartyLegalEntity?.RegistrationName,
    ),
    leitwegId: t(root.BuyerReference),
    lines: (root.InvoiceLine ?? root.CreditNoteLine).length,
    grandTotal: t(root.LegalMonetaryTotal.TaxInclusiveAmount),
    due: t(root.LegalMonetaryTotal.PayableAmount),
  };
}
console.log("(b) CII :", normalize(xr));
console.log("(b) FX  :", normalize(embedded[0].xml));
if (ublPath) console.log("(b) UBL :", normalize(fs.readFileSync(ublPath, "utf8")));
