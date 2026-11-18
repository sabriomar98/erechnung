"use client";

import { useCallback, useEffect, useRef } from "react";
import type { RenderOptions } from "@/lib/einvoice/render-pdf";
import type { Invoice, ReadResult } from "@/lib/einvoice/types";

type Pending = { resolve: (v: unknown) => void; reject: (e: unknown) => void };

/** One lazily created worker per page; request/response matched by id. */
export function useViewerWorker() {
  const worker = useRef<Worker | null>(null);
  const pending = useRef(new Map<number, Pending>());
  const nextId = useRef(1);

  const get = useCallback(() => {
    if (!worker.current) {
      const w = new Worker(new URL("../../workers/viewer.worker.ts", import.meta.url), {
        type: "module",
      });
      w.onmessage = ({ data }) => {
        const p = pending.current.get(data.id);
        if (!p) return;
        pending.current.delete(data.id);
        if (data.error) p.reject(new Error(data.error));
        else p.resolve(data.result ?? data.pdf);
      };
      worker.current = w;
    }
    return worker.current;
  }, []);

  useEffect(() => () => worker.current?.terminate(), []);

  const call = useCallback(
    <T>(msg: object, transfer: Transferable[] = []) =>
      new Promise<T>((resolve, reject) => {
        const id = nextId.current++;
        pending.current.set(id, { resolve: resolve as (v: unknown) => void, reject });
        get().postMessage({ ...msg, id }, transfer);
      }),
    [get],
  );

  const read = useCallback(
    (buffer: ArrayBuffer) => call<ReadResult>({ type: "read", buffer }, [buffer]),
    [call],
  );
  const render = useCallback(
    (invoice: Invoice, options: RenderOptions) =>
      call<Uint8Array>({ type: "render", invoice, options }),
    [call],
  );
  return { read, render };
}
