import { mapCii } from "./cii";
import { extractEmbeddedFiles, rankXmlCandidates } from "./pdf";
import type { Invoice, ReadResult } from "./types";
import { mapUbl } from "./ubl";
import { decodeXml, parseXml, XmlError, type Node } from "./xml";

export const MAX_FILE_BYTES = 10 * 1024 * 1024;

/** Map a parsed XML tree to an invoice, or throw XmlError("notInvoice"). */
export function invoiceFromTree(tree: Node): Invoice {
  if (tree.CrossIndustryInvoice) return mapCii(tree.CrossIndustryInvoice);
  if (tree.Invoice) return mapUbl(tree.Invoice, "invoice");
  if (tree.CreditNote) return mapUbl(tree.CreditNote, "creditNote");
  throw new XmlError("notInvoice", `root element: ${Object.keys(tree).find((k) => k !== "?xml")}`);
}

export function readInvoiceXml(bytes: Uint8Array): Invoice {
  return invoiceFromTree(parseXml(decodeXml(bytes)));
}

function isPdf(bytes: Uint8Array): boolean {
  // "%PDF" may be preceded by junk bytes; the spec tolerates it within the first 1024 bytes.
  return new TextDecoder("latin1").decode(bytes.subarray(0, 1024)).includes("%PDF-");
}

function isXmlLike(bytes: Uint8Array): boolean {
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 512)).replace(/^﻿|^ï»¿/, "");
  return head.trimStart().startsWith("<");
}

/** Single entry point for the viewer: detects XML vs PDF by content, never by file extension. */
export async function readInvoiceFile(bytes: Uint8Array): Promise<ReadResult> {
  if (bytes.byteLength > MAX_FILE_BYTES) return { ok: false, error: "tooLarge" };
  try {
    if (isPdf(bytes)) {
      let files;
      try {
        files = await extractEmbeddedFiles(bytes);
      } catch (e) {
        return { ok: false, error: "pdfBroken", detail: String(e) };
      }
      let lastError: unknown;
      for (const f of rankXmlCandidates(files)) {
        try {
          return {
            ok: true,
            invoice: readInvoiceXml(f.bytes),
            container: "pdf",
            embeddedName: f.name,
          };
        } catch (e) {
          lastError = e;
        }
      }
      if (lastError instanceof XmlError && lastError.code === "malformed") {
        return { ok: false, error: "malformed", detail: lastError.message };
      }
      return { ok: false, error: "pdfWithoutXml" };
    }
    if (isXmlLike(bytes)) {
      return { ok: true, invoice: readInvoiceXml(bytes), container: "xml" };
    }
    return { ok: false, error: "unsupported" };
  } catch (e) {
    if (e instanceof XmlError) return { ok: false, error: e.code, detail: e.message };
    return { ok: false, error: "unknown", detail: String(e) };
  }
}
