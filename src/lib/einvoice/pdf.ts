import {
  decodePDFRawStream,
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFHexString,
  PDFName,
  PDFRawStream,
  PDFString,
} from "pdf-lib";

export interface EmbeddedFile {
  name: string;
  bytes: Uint8Array;
}

// Names used by ZUGFeRD 2.x / Factur-X / XRechnung-in-PDF, in order of preference.
const PREFERRED = ["factur-x.xml", "zugferd-invoice.xml", "xrechnung.xml", "zugferd_invoice.xml"];

function decodeName(obj: unknown): string {
  if (obj instanceof PDFString || obj instanceof PDFHexString) return obj.decodeText();
  return String(obj ?? "");
}

function readSpec(spec: PDFDict): EmbeddedFile | undefined {
  const name = decodeName(spec.lookup(PDFName.of("UF")) ?? spec.lookup(PDFName.of("F")));
  const ef = spec.lookupMaybe(PDFName.of("EF"), PDFDict);
  const stream = ef?.lookup(PDFName.of("UF")) ?? ef?.lookup(PDFName.of("F"));
  if (!(stream instanceof PDFRawStream)) return undefined;
  return { name, bytes: decodePDFRawStream(stream).decode() };
}

/** All embedded files from the EmbeddedFiles name tree and the PDF/A-3 /AF array. */
export async function extractEmbeddedFiles(pdf: Uint8Array): Promise<EmbeddedFile[]> {
  const doc = await PDFDocument.load(pdf, { updateMetadata: false, throwOnInvalidObject: false });
  const found = new Map<string, EmbeddedFile>();
  const add = (f?: EmbeddedFile) => {
    if (f && !found.has(f.name)) found.set(f.name, f);
  };

  const walk = (node: PDFDict, depth: number) => {
    if (depth > 20) return; // guard against cyclic/hostile trees
    const names = node.lookupMaybe(PDFName.of("Names"), PDFArray);
    if (names) {
      for (let i = 1; i < names.size(); i += 2) {
        const spec = names.lookup(i);
        if (spec instanceof PDFDict) add(readSpec(spec));
      }
    }
    const kids = node.lookupMaybe(PDFName.of("Kids"), PDFArray);
    if (kids) {
      for (let i = 0; i < kids.size(); i++) {
        const kid = kids.lookup(i);
        if (kid instanceof PDFDict) walk(kid, depth + 1);
      }
    }
  };

  const ef = doc.catalog
    .lookupMaybe(PDFName.of("Names"), PDFDict)
    ?.lookupMaybe(PDFName.of("EmbeddedFiles"), PDFDict);
  if (ef) walk(ef, 0);

  const af = doc.catalog.lookupMaybe(PDFName.of("AF"), PDFArray);
  if (af) {
    for (let i = 0; i < af.size(); i++) {
      const spec = af.lookup(i);
      if (spec instanceof PDFDict) add(readSpec(spec));
    }
  }
  return [...found.values()];
}

/** XML candidates, preferred invoice file names first. */
export function rankXmlCandidates(files: EmbeddedFile[]): EmbeddedFile[] {
  const xml = files.filter((f) => /\.xml$/i.test(f.name) || looksLikeXml(f.bytes));
  const rank = (f: EmbeddedFile) => {
    const i = PREFERRED.indexOf(f.name.toLowerCase());
    return i === -1 ? PREFERRED.length : i;
  };
  return xml.sort((a, b) => rank(a) - rank(b));
}

function looksLikeXml(bytes: Uint8Array): boolean {
  const head = new TextDecoder().decode(bytes.subarray(0, 100)).trimStart();
  return head.startsWith("<?xml") || head.startsWith("<");
}
