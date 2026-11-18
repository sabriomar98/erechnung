import { PDFDocument, rgb, StandardFonts, type PDFFont, type PDFPage } from "pdf-lib";
import {
  formatAmount,
  formatDate,
  formatIban,
  formatNumber,
  formatPercent,
  paymentMeansLabel,
  typeCodeLabel,
  unitLabel,
  type UiLocale,
} from "./format";
import type { Address, Invoice, Party } from "./types";

export type PdfLabels = Record<string, string>;

export interface RenderOptions {
  locale: UiLocale;
  /** Keys of messages `viewer.invoice`. */
  labels: PdfLabels;
  /** Keys of messages `viewer.vatCategories`. */
  vatCategories: PdfLabels;
  /** Small print at the bottom of every page (source + "XML is authoritative"). */
  footer: string;
  title?: string;
}

const A4 = { w: 595.28, h: 841.89 };
const M = 48; // margin
const NAVY = rgb(0.11, 0.23, 0.4);
const GREY = rgb(0.4, 0.43, 0.48);
const LINE = rgb(0.85, 0.87, 0.9);

/**
 * Readable A4 rendering of an invoice (viewer export, Factur-X visual part).
 * Standard Helvetica (WinAnsi): characters outside WinAnsi are replaced. Not PDF/A — the
 * generator (Sprint 3) must embed a font for PDF/A-3 conformance.
 */
export async function renderInvoicePdf(inv: Invoice, o: RenderOptions): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const L = (k: string) => o.labels[k] ?? k;
  const money = (v?: string) => formatAmount(v, inv.currency, o.locale);
  const date = (v?: string) => formatDate(v, o.locale);

  doc.setTitle(o.title ?? `${L(inv.kind)} ${inv.number ?? ""}`.trim());
  doc.setCreator("E-Rechnungslupe");
  doc.setProducer("E-Rechnungslupe (pdf-lib)");

  let page: PDFPage = doc.addPage([A4.w, A4.h]);
  let y = A4.h - M;

  const safe = (s: string) => sanitize(s, font);
  const newPage = () => {
    page = doc.addPage([A4.w, A4.h]);
    y = A4.h - M;
  };
  const ensure = (h: number) => {
    if (y - h < M + 30) newPage();
  };
  const text = (s: string, x: number, size = 9, f: PDFFont = font, color = rgb(0.1, 0.12, 0.16)) =>
    page.drawText(safe(s), { x, y, size, font: f, color });
  const textRight = (s: string, right: number, size = 9, f: PDFFont = font) => {
    const str = safe(s);
    page.drawText(str, { x: right - f.widthOfTextAtSize(str, size), y, size, font: f });
  };
  const wrap = (s: string, width: number, size = 9, f: PDFFont = font) =>
    wrapText(safe(s), width, size, f);
  const hr = () => {
    page.drawLine({ start: { x: M, y }, end: { x: A4.w - M, y }, thickness: 0.6, color: LINE });
  };

  // --- Header: seller small line + document title
  const seller = partyLines(inv.seller);
  text(seller.slice(0, 3).join(" · "), M, 8, font, GREY);
  y -= 26;
  text(`${L(inv.kind)} ${inv.number ?? ""}`, M, 18, bold, NAVY);
  y -= 26;

  // --- Address blocks: buyer (left), meta (right)
  const top = y;
  text(L("buyer"), M, 8, bold, GREY);
  y -= 13;
  for (const l of partyLines(inv.buyer)) {
    text(l, M);
    y -= 12;
  }
  const leftBottom = y;
  y = top;
  const meta: [string, string | undefined][] = [
    [L("issueDate"), date(inv.issueDate)],
    [L("dueDate"), date(inv.dueDate)],
    [L("deliveryDate"), date(inv.deliveryDate)],
    [L("period"), inv.period ? `${date(inv.period.start)} – ${date(inv.period.end)}` : undefined],
    [L("buyerReference"), inv.buyerReference],
    [L("orderReference"), inv.orderReference],
    [L("contractReference"), inv.contractReference],
    [L("precedingInvoice"), inv.precedingInvoice],
    [L("typeCode"), typeCodeLabel(inv.typeCode, o.locale)],
  ];
  const mx = 330;
  for (const [k, v] of meta) {
    if (!v) continue;
    text(k, mx, 8, font, GREY);
    textRight(v, A4.w - M);
    y -= 12;
  }
  y = Math.min(y, leftBottom) - 14;

  // --- Seller block (full)
  text(L("seller"), M, 8, bold, GREY);
  y -= 13;
  const sellerDetails = [
    ...seller,
    inv.seller.vatId && `${L("vatId")}: ${inv.seller.vatId}`,
    inv.seller.taxNumber && `${L("taxNumber")}: ${inv.seller.taxNumber}`,
    contactLine(inv.seller),
  ].filter(Boolean) as string[];
  for (const l of sellerDetails) {
    ensure(12);
    text(l, M);
    y -= 12;
  }
  y -= 10;

  // --- Line items table
  // Right edges of numeric columns; "total" is the page edge.
  const cols = { pos: M, desc: M + 28, qty: 330, price: 400, vat: 440, total: A4.w - M };
  const header = () => {
    ensure(30);
    page.drawRectangle({
      x: M,
      y: y - 4,
      width: A4.w - 2 * M,
      height: 16,
      color: rgb(0.95, 0.96, 0.98),
    });
    text(L("pos"), cols.pos, 8, bold);
    text(L("description"), cols.desc, 8, bold);
    textRight(L("quantity"), cols.qty, 8, bold);
    textRight(L("unitPrice"), cols.price, 8, bold);
    textRight(L("vatRate"), cols.vat, 8, bold);
    textRight(L("lineTotal"), cols.total, 8, bold);
    y -= 18;
  };
  header();
  inv.lines.forEach((l, i) => {
    const desc = wrap(
      [l.name, l.description].filter(Boolean).join(" – "),
      cols.qty - cols.desc - 60,
    );
    const extra = [
      l.sellerItemId && `${l.sellerItemId}`,
      l.period && `${date(l.period.start)} – ${date(l.period.end)}`,
      l.note,
    ].filter(Boolean) as string[];
    const extraLines = extra.flatMap((e) => wrap(e, cols.qty - cols.desc - 60, 7.5));
    const h = desc.length * 11 + extraLines.length * 10 + 6;
    if (y - h < M + 30) {
      newPage();
      header();
    }
    text(l.id ?? String(i + 1), cols.pos);
    textRight(
      `${formatNumber(l.quantity, o.locale)} ${unitLabel(l.unitCode, o.locale)}`.trim(),
      cols.qty,
    );
    textRight(money(l.netPrice), cols.price);
    textRight(formatPercent(l.vatRate, o.locale), cols.vat);
    textRight(money(l.lineNet), cols.total);
    for (const d of desc) {
      text(d, cols.desc);
      y -= 11;
    }
    for (const e of extraLines) {
      text(e, cols.desc, 7.5, font, GREY);
      y -= 10;
    }
    y -= 4;
    hr();
    y -= 10;
  });

  // --- Document-level allowances / charges
  if (inv.allowancesCharges.length) {
    ensure(20 + inv.allowancesCharges.length * 12);
    text(L("allowancesCharges"), M, 9, bold);
    y -= 13;
    for (const a of inv.allowancesCharges) {
      text(`${a.isCharge ? L("charge") : L("allowance")}${a.reason ? `: ${a.reason}` : ""}`, M);
      textRight(`${a.isCharge ? "" : "−"}${money(a.amount)}`, cols.total);
      y -= 12;
    }
    y -= 6;
  }

  // --- Totals
  const t = inv.totals;
  const totals: [string, string | undefined, boolean?][] = [
    [L("lineNetTotal"), t.lineNet],
    [L("allowanceTotal"), t.allowances],
    [L("chargeTotal"), t.charges],
    [L("taxExclusive"), t.taxExclusive],
    [L("taxTotal"), t.taxTotal],
    [L("taxInclusive"), t.taxInclusive, true],
    [L("prepaid"), t.prepaid],
    [L("rounding"), t.rounding],
    [L("payable"), t.payable, true],
  ];
  ensure(totals.length * 13 + 10);
  for (const [k, v, strong] of totals) {
    if (!v) continue;
    const f = strong ? bold : font;
    text(k, 330, 9, f);
    textRight(money(v), cols.total, 9, f);
    y -= 13;
  }
  y -= 8;

  // --- VAT breakdown
  if (inv.vat.length) {
    ensure(20 + inv.vat.length * 12);
    text(L("vatBreakdown"), M, 9, bold);
    y -= 13;
    for (const v of inv.vat) {
      const cat = v.category ? (o.vatCategories[v.category] ?? v.category) : "";
      text(`${cat} ${formatPercent(v.rate, o.locale)}`.trim(), M);
      textRight(`${L("taxableAmount")} ${money(v.taxable)}`, 440);
      textRight(money(v.tax), cols.total);
      y -= 12;
      if (v.exemptionReason) {
        for (const r of wrap(v.exemptionReason, 380, 7.5)) {
          text(r, M + 10, 7.5, font, GREY);
          y -= 10;
        }
      }
    }
    y -= 8;
  }

  // --- Payment
  const p = inv.payment;
  const pay = [
    p.meansCode &&
      `${L("paymentMeans")}: ${p.meansText ?? paymentMeansLabel(p.meansCode, o.locale)}`,
    ...p.accounts.flatMap((a) =>
      [
        a?.iban && `${L("iban")}: ${formatIban(a.iban)}`,
        a?.bic && `${L("bic")}: ${a.bic}`,
        a?.name && `${L("accountName")}: ${a.name}`,
      ].filter(Boolean),
    ),
    p.remittance && `${L("remittance")}: ${p.remittance}`,
    p.mandate && `${L("mandate")}: ${p.mandate}`,
  ].filter(Boolean) as string[];
  const termLines = p.terms ? wrap(p.terms, A4.w - 2 * M) : [];
  if (pay.length || termLines.length) {
    ensure(20 + (pay.length + termLines.length) * 12);
    text(L("payment"), M, 9, bold);
    y -= 13;
    for (const l of [...pay, ...termLines]) {
      ensure(12);
      text(l, M);
      y -= 12;
    }
    y -= 8;
  }

  // --- Notes
  if (inv.notes.length) {
    ensure(24);
    text(L("notes"), M, 9, bold);
    y -= 13;
    for (const n of inv.notes.flatMap((n) => wrap(n, A4.w - 2 * M))) {
      ensure(12);
      text(n, M);
      y -= 12;
    }
  }

  // --- Footer on every page
  const pages = doc.getPages();
  pages.forEach((pg, i) => {
    const f = safe(o.footer);
    pg.drawText(f, { x: M, y: 24, size: 7, font, color: GREY, maxWidth: A4.w - 2 * M - 40 });
    const n = `${i + 1}/${pages.length}`;
    pg.drawText(n, {
      x: A4.w - M - font.widthOfTextAtSize(n, 7),
      y: 24,
      size: 7,
      font,
      color: GREY,
    });
  });

  return doc.save();
}

function addressLines(a?: Address): string[] {
  if (!a) return [];
  return [
    ...(a.lines ?? []),
    [a.postcode, a.city].filter(Boolean).join(" "),
    a.country !== "DE" ? a.country : undefined,
  ].filter(Boolean) as string[];
}

function partyLines(p: Party): string[] {
  return [
    p.name,
    p.tradingName && p.tradingName !== p.name ? p.tradingName : undefined,
    ...addressLines(p.address),
  ].filter(Boolean) as string[];
}

function contactLine(p: Party): string | undefined {
  const c = p.contact;
  if (!c) return undefined;
  return [c.name, c.phone, c.email].filter(Boolean).join(" · ") || undefined;
}

/** Replace characters the standard font cannot encode (WinAnsi) instead of throwing. */
function sanitize(s: string, font: PDFFont): string {
  const clean = s.replace(/[\t\r]/g, " ").replace(/\n/g, " ");
  let out = "";
  for (const ch of clean) {
    try {
      font.encodeText(ch);
      out += ch;
    } catch {
      out += "?";
    }
  }
  return out;
}

function wrapText(s: string, width: number, size: number, font: PDFFont): string[] {
  if (!s) return [];
  const words = s.split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (font.widthOfTextAtSize(next, size) <= width) {
      cur = next;
      continue;
    }
    if (cur) lines.push(cur);
    // Hard-break words longer than the column (IBANs, URLs).
    let rest = w;
    while (font.widthOfTextAtSize(rest, size) > width && rest.length > 1) {
      let cut = rest.length - 1;
      while (cut > 1 && font.widthOfTextAtSize(rest.slice(0, cut), size) > width) cut--;
      lines.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    cur = rest;
  }
  if (cur) lines.push(cur);
  return lines;
}
