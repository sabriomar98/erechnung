import { XMLParser, XMLValidator } from "fast-xml-parser";

// Elements that may repeat in UBL or CII. Forcing arrays keeps mappers branch-free.
const ARRAY_TAGS = new Set([
  // UBL
  "Note",
  "InvoiceLine",
  "CreditNoteLine",
  "TaxTotal",
  "TaxSubtotal",
  "AllowanceCharge",
  "PaymentMeans",
  "PaymentTerms",
  "PartyTaxScheme",
  "PartyIdentification",
  "AdditionalDocumentReference",
  "AddressLine",
  "BillingReference",
  // CII
  "IncludedNote",
  "IncludedSupplyChainTradeLineItem",
  "ApplicableTradeTax",
  "SpecifiedTradeAllowanceCharge",
  "SpecifiedTradeSettlementPaymentMeans",
  "SpecifiedTaxRegistration",
  "AdditionalReferencedDocument",
  "SpecifiedTradePaymentTerms",
  "TaxTotalAmount",
  "InvoiceReferencedDocument",
]);

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@",
  removeNSPrefix: true,
  // Security: never expand entities (no XXE / billion laughs). DOCTYPEs are rejected beforehand.
  processEntities: false,
  htmlEntities: false,
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: true,
  isArray: (name) => ARRAY_TAGS.has(name),
});

// Narrow, permissive node type: the parsed tree is untyped by nature.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Node = any;

export class XmlError extends Error {
  constructor(
    public code: "malformed" | "notInvoice",
    detail?: string,
  ) {
    super(detail ?? code);
  }
}

/** Decode bytes honouring BOM and the XML declaration's encoding (e.g. ISO-8859-1). */
export function decodeXml(bytes: Uint8Array): string {
  const head = new TextDecoder("latin1").decode(bytes.subarray(0, 200));
  const declared = /encoding\s*=\s*["']([A-Za-z0-9._-]+)["']/.exec(head)?.[1]?.toLowerCase();
  let label = "utf-8";
  if (declared && declared !== "utf-8" && declared !== "utf8") {
    try {
      new TextDecoder(declared);
      label = declared;
    } catch {
      /* unknown label: fall back to UTF-8 */
    }
  }
  return new TextDecoder(label).decode(bytes); // strips a UTF-8 BOM
}

export function parseXml(text: string): Node {
  if (/<!DOCTYPE|<!ENTITY/i.test(text)) {
    throw new XmlError("malformed", "DOCTYPE/ENTITY declarations are not allowed in e-invoices");
  }
  const valid = XMLValidator.validate(text);
  if (valid !== true) {
    throw new XmlError(
      "malformed",
      `${valid.err.msg} (line ${valid.err.line}, column ${valid.err.col})`,
    );
  }
  return parser.parse(text);
}

/** Text content of a node, whether it has attributes or not. */
export function txt(node: Node): string | undefined {
  if (node == null) return undefined;
  if (Array.isArray(node)) return txt(node[0]);
  if (typeof node === "object") {
    const v = node["#text"];
    return v == null || v === "" ? undefined : String(v);
  }
  const s = String(node);
  return s === "" ? undefined : s;
}

export function attr(node: Node, name: string): string | undefined {
  if (node == null || typeof node !== "object") return undefined;
  const n = Array.isArray(node) ? node[0] : node;
  return n?.[`@${name}`] ?? undefined;
}

export function arr(node: Node): Node[] {
  if (node == null) return [];
  return Array.isArray(node) ? node : [node];
}

/** First element if the node was forced into an array. */
export function one(node: Node): Node {
  return Array.isArray(node) ? node[0] : node;
}

/** Drop undefined/empty fields so the UI can test presence with a simple truthiness check. */
export function compact<T extends object>(o: T): T | undefined {
  const entries = Object.entries(o).filter(
    ([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0),
  );
  return entries.length ? (Object.fromEntries(entries) as T) : undefined;
}
