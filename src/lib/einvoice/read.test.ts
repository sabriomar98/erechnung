import fs from "node:fs";
import path from "node:path";
import { PDFDocument } from "pdf-lib";
import { describe, expect, it } from "vitest";
import { classifyProfile } from "./profile";
import { MAX_FILE_BYTES, readInvoiceFile } from "./read";

const FIX = path.resolve(__dirname, "../../../test/fixtures");
const kositDir = path.join(FIX, "kosit");
const kositFiles = fs.readdirSync(kositDir).filter((f) => f.endsWith(".xml"));
const load = (p: string) => new Uint8Array(fs.readFileSync(p));
const enc = (s: string) => new TextEncoder().encode(s);

async function read(file: string) {
  const r = await readInvoiceFile(load(path.join(kositDir, file)));
  if (!r.ok) throw new Error(`${file}: ${r.error} ${r.detail ?? ""}`);
  return r.invoice;
}

describe("official KoSIT test suite", () => {
  it.each(kositFiles)("%s is read with its key fields", async (file) => {
    const inv = await read(file);
    expect(inv.number).toBeTruthy();
    expect(inv.issueDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(inv.seller.name).toBeTruthy();
    expect(inv.buyer.name).toBeTruthy();
    expect(inv.lines.length).toBeGreaterThan(0);
    expect(inv.totals.payable).toBeTruthy();
    expect(inv.vat.length).toBeGreaterThan(0);
    expect(inv.profile.label).toMatch(/^XRechnung/);
  });

  // Each business case exists as UBL and CII: both syntaxes must normalize to the same data.
  const pairs = kositFiles
    .filter((f) => f.endsWith("_ubl.xml"))
    .map((f) => [f, f.replace("_ubl.xml", "_uncefact.xml")])
    .filter(([, cii]) => kositFiles.includes(cii));

  it.each(pairs)("%s and %s normalize identically", async (ublFile, ciiFile) => {
    const [u, c] = await Promise.all([read(ublFile), read(ciiFile)]);
    expect(u.syntax).toBe("UBL");
    expect(c.syntax).toBe("CII");
    const n = (v?: string) => (v == null ? v : Number(v));
    for (const k of ["number", "issueDate", "currency", "buyerReference", "dueDate"] as const) {
      expect(c[k], k).toEqual(u[k]);
    }
    expect(c.seller.name).toEqual(u.seller.name);
    // Known data difference in the official fixtures: 01.21a UBL says "DE 123456789",
    // the CII twin "DE152338654". Not a parser issue.
    if (!ublFile.startsWith("01.21a")) expect(c.seller.vatId).toEqual(u.seller.vatId);
    expect(c.lines.length).toBe(u.lines.length);
    expect(n(c.totals.payable)).toBe(n(u.totals.payable));
    expect(n(c.totals.taxInclusive)).toBe(n(u.totals.taxInclusive));
    expect(n(c.totals.taxTotal)).toBe(n(u.totals.taxTotal));
    expect(c.payment.accounts.map((a) => a?.iban)).toEqual(u.payment.accounts.map((a) => a?.iban));
  });
});

describe("ZUGFeRD / PDF", () => {
  it("extracts the embedded XML from a Factur-X PDF", async () => {
    const r = await readInvoiceFile(load(path.join(FIX, "generated/zugferd-en16931.pdf")));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.container).toBe("pdf");
    expect(r.embeddedName).toBe("factur-x.xml");
    expect(r.invoice.syntax).toBe("CII");
    expect(r.invoice.profile.isEInvoice).toBe(true);
  });

  it("reports a plain PDF as 'not an e-invoice'", async () => {
    const doc = await PDFDocument.create();
    doc.addPage();
    const r = await readInvoiceFile(await doc.save());
    expect(r).toEqual({ ok: false, error: "pdfWithoutXml" });
  });

  it("reports a broken PDF", async () => {
    const r = await readInvoiceFile(enc("%PDF-1.7\n garbage"));
    expect(r.ok).toBe(false);
    if (!r.ok) expect(["pdfBroken", "pdfWithoutXml"]).toContain(r.error);
  });
});

describe("robustness and security", () => {
  it("rejects DOCTYPE/entity declarations (XXE, billion laughs)", async () => {
    const xxe = `<?xml version="1.0"?><!DOCTYPE x [<!ENTITY e SYSTEM "file:///etc/passwd">]><Invoice>&e;</Invoice>`;
    expect(await readInvoiceFile(enc(xxe))).toMatchObject({ ok: false, error: "malformed" });
  });

  it("rejects malformed XML", async () => {
    expect(await readInvoiceFile(enc("<Invoice><ID>1</Invoice>"))).toMatchObject({
      ok: false,
      error: "malformed",
    });
  });

  it("rejects XML that is not an invoice", async () => {
    expect(await readInvoiceFile(enc("<html><body/></html>"))).toMatchObject({
      ok: false,
      error: "notInvoice",
    });
  });

  it("rejects unsupported binary content", async () => {
    expect(await readInvoiceFile(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toEqual({
      ok: false,
      error: "unsupported",
    });
  });

  it("rejects files above the size limit", async () => {
    expect(await readInvoiceFile(new Uint8Array(MAX_FILE_BYTES + 1))).toEqual({
      ok: false,
      error: "tooLarge",
    });
  });

  it("honours ISO-8859-1 encoding declarations", async () => {
    const xml = `<?xml version="1.0" encoding="ISO-8859-1"?><Invoice xmlns="urn:oasis:names:specification:ubl:schema:xsd:Invoice-2" xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2" xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"><cbc:ID>1</cbc:ID><cac:AccountingSupplierParty><cac:Party><cac:PartyName><cbc:Name>Müller GmbH</cbc:Name></cac:PartyName></cac:Party></cac:AccountingSupplierParty></Invoice>`;
    const bytes = Uint8Array.from(xml, (ch) => ch.charCodeAt(0)); // latin1 bytes
    const r = await readInvoiceFile(bytes);
    expect(r.ok && r.invoice.seller.name).toBe("Müller GmbH");
  });
});

describe("profile classification", () => {
  it.each([
    [
      "urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0",
      "XRechnung 3.0",
      true,
    ],
    ["urn:factur-x.eu:1p0:minimum", "ZUGFeRD / Factur-X MINIMUM", false],
    ["urn:factur-x.eu:1p0:basicwl", "ZUGFeRD / Factur-X BASIC WL", false],
    [
      "urn:cen.eu:en16931:2017#compliant#urn:factur-x.eu:1p0:basic",
      "ZUGFeRD / Factur-X BASIC",
      true,
    ],
    [
      "urn:cen.eu:en16931:2017#conformant#urn:factur-x.eu:1p0:extended",
      "ZUGFeRD / Factur-X EXTENDED",
      true,
    ],
  ])("%s → %s", (id, label, isEInvoice) => {
    expect(classifyProfile(id)).toMatchObject({ label, isEInvoice });
  });
});
