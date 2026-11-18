import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import de from "../../../messages/de.json";
import { readInvoiceFile } from "./read";
import { renderInvoicePdf } from "./render-pdf";

const dir = path.resolve(__dirname, "../../../test/fixtures/kosit");
const files = fs.readdirSync(dir).filter((f) => f.endsWith(".xml"));

describe("renderInvoicePdf", () => {
  it.each(files)("renders %s and the PDF round-trips through the reader", async (f) => {
    const r = await readInvoiceFile(new Uint8Array(fs.readFileSync(path.join(dir, f))));
    if (!r.ok) throw new Error(r.error);
    const pdf = await renderInvoicePdf(r.invoice, {
      locale: "de",
      labels: de.viewer.invoice,
      vatCategories: de.viewer.vatCategories,
      footer: "Test",
    });
    expect(new TextDecoder().decode(pdf.subarray(0, 5))).toBe("%PDF-");
    // A rendered PDF has no embedded XML: the reader must say so.
    expect(await readInvoiceFile(pdf)).toEqual({ ok: false, error: "pdfWithoutXml" });
  });
});
