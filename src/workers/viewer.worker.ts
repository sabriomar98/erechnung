/// <reference lib="webworker" />
// Parses and renders invoices off the main thread. Files never leave the browser.
import { readInvoiceFile } from "@/lib/einvoice/read";
import { renderInvoicePdf, type RenderOptions } from "@/lib/einvoice/render-pdf";
import type { Invoice } from "@/lib/einvoice/types";

export type ViewerRequest =
  | { id: number; type: "read"; buffer: ArrayBuffer }
  | { id: number; type: "render"; invoice: Invoice; options: RenderOptions };

declare const self: DedicatedWorkerGlobalScope;

self.onmessage = async ({ data }: MessageEvent<ViewerRequest>) => {
  try {
    if (data.type === "read") {
      self.postMessage({ id: data.id, result: await readInvoiceFile(new Uint8Array(data.buffer)) });
    } else {
      const pdf = await renderInvoicePdf(data.invoice, data.options);
      self.postMessage({ id: data.id, pdf }, [pdf.buffer]);
    }
  } catch (e) {
    self.postMessage({ id: data.id, error: String(e) });
  }
};
