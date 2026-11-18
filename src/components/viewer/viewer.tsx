"use client";

import { track } from "@vercel/analytics";
import { AnimatePresence, m } from "motion/react";
import {
  AlertTriangle,
  Check,
  FileDown,
  Link2,
  Printer,
  RotateCcw,
  ScanSearch,
} from "lucide-react";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ds/primitives";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { formatAmount } from "@/lib/einvoice/format";
import { MAX_FILE_BYTES } from "@/lib/einvoice/read";
import type { Invoice, ReadErrorCode } from "@/lib/einvoice/types";
import { duration, ease, spring } from "@/lib/motion";
import { Dropzone } from "./dropzone";
import { InvoiceView } from "./invoice-view";
import { useViewerWorker } from "./use-viewer-worker";

type State =
  | { status: "idle" }
  | { status: "reading" }
  | { status: "error"; error: ReadErrorCode; detail?: string }
  | { status: "done"; invoice: Invoice; container: "xml" | "pdf" };

const SAMPLES = [
  { key: "sampleXrechnung", file: "beispiel-xrechnung-cii.xml" },
  { key: "sampleUbl", file: "beispiel-xrechnung-ubl.xml" },
  { key: "sampleZugferd", file: "beispiel-zugferd.pdf" },
] as const;

export function Viewer() {
  const t = useTranslations("viewer");
  const ti = useTranslations("viewer.invoice");
  const locale = useLocale() as "de" | "en";
  const messages = useMessages() as unknown as {
    viewer: { invoice: Record<string, string>; vatCategories: Record<string, string> };
  };
  const { read, render } = useViewerWorker();
  const [state, setState] = useState<State>({ status: "idle" });
  const [exporting, setExporting] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  const open = useCallback(
    async (buffer: ArrayBuffer, source: "drop" | "picker" | "sample") => {
      track("file_dropped", { source });
      if (buffer.byteLength > MAX_FILE_BYTES) {
        setState({ status: "error", error: "tooLarge" });
        return;
      }
      setState({ status: "reading" });
      try {
        const r = await read(buffer);
        if (r.ok) {
          setState({ status: "done", invoice: r.invoice, container: r.container });
          track("view_success", { syntax: r.invoice.syntax, profile: r.invoice.profile.label });
        } else {
          setState({ status: "error", error: r.error, detail: r.detail });
          track("view_error", { error: r.error });
        }
      } catch (e) {
        setState({ status: "error", error: "unknown", detail: String(e) });
      }
      // Move focus to the outcome so keyboard and screen-reader users land on it.
      requestAnimationFrame(() => resultRef.current?.focus());
    },
    [read],
  );

  const loadSample = async (file: string) => {
    const res = await fetch(`/samples/${file}`);
    void open(await res.arrayBuffer(), "sample");
  };

  const exportPdf = async () => {
    if (state.status !== "done") return;
    setExporting(true);
    try {
      const inv = state.invoice;
      const pdf = await render(inv, {
        locale,
        labels: messages.viewer.invoice,
        vatCategories: messages.viewer.vatCategories,
        footer: `${t("result.pdfFooter")} (${inv.profile.label})`,
      });
      const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `${(inv.number ?? "rechnung").replace(/[^\w.-]+/g, "_")}-lesbar.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      track("pdf_exported");
      toast.success(t("result.pdfDone"));
    } catch {
      toast.error(t("errors.unknown"));
    } finally {
      setExporting(false);
    }
  };

  const share = async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        await navigator.share({ url, title: document.title });
        return;
      }
      await navigator.clipboard.writeText(url);
      toast.success(t("result.copied"));
    } catch {
      /* share sheet dismissed or clipboard blocked */
    }
  };

  const reset = () => setState({ status: "idle" });

  if (state.status === "done") {
    const { invoice, container } = state;
    const money = (n: number) => formatAmount(n.toFixed(2), invoice.currency, locale);
    const payable = Number(invoice.totals.payable ?? invoice.totals.taxInclusive);
    const actions = (
      <>
        <Button size="lg" onClick={exportPdf} disabled={exporting} className="w-full">
          <FileDown aria-hidden="true" /> {t("result.pdf")}
        </Button>
        <Button size="lg" variant="outline" onClick={() => window.print()} className="w-full">
          <Printer aria-hidden="true" /> {t("result.print")}
        </Button>
        <Button size="lg" variant="ghost" onClick={share} className="w-full">
          <Link2 aria-hidden="true" /> {t("result.copyLink")}
        </Button>
      </>
    );
    return (
      <div ref={resultRef} tabIndex={-1} className="outline-none">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* The invoice lands like a sheet of paper. */}
          <m.div
            layoutId="viewer-surface"
            initial={{ opacity: 0, y: 24, rotate: -1.2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ ...spring.gentle, opacity: { duration: duration.base } }}
            className="min-w-0"
          >
            <InvoiceView invoice={invoice} />
          </m.div>

          <m.aside
            className="no-print space-y-4 lg:sticky lg:top-24"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: duration.slow, ease: ease.outExpo }}
          >
            <div className="paper rounded-xl p-5" role="status">
              <p className="text-success flex items-center gap-2 text-sm font-medium">
                <Check className="size-4" aria-hidden="true" /> {t("result.detected")}
              </p>
              <p className="mt-2 font-semibold">{invoice.profile.label}</p>
              <p className="text-muted-foreground font-mono text-xs">
                {invoice.syntax} · {container.toUpperCase()}
              </p>
              {Number.isFinite(payable) && (
                <div className="border-line mt-5 border-t pt-4">
                  <p className="text-muted-foreground text-sm">{ti("payable")}</p>
                  <p className="mt-1 text-3xl font-semibold tracking-tight">
                    <AnimatedNumber value={payable} format={money} />
                  </p>
                </div>
              )}
            </div>
            {!invoice.profile.isEInvoice && invoice.profile.zugferdProfile && (
              <p className="border-warning/40 bg-warning-soft flex gap-2 rounded-xl border p-4 text-sm">
                <AlertTriangle className="text-warning size-4 shrink-0" aria-hidden="true" />
                {t("result.notEInvoiceProfile", { profile: invoice.profile.zugferdProfile })}
              </p>
            )}
            <div className="hidden space-y-2 lg:block">{actions}</div>
            <Button variant="outline" onClick={reset} className="w-full">
              <RotateCcw aria-hidden="true" /> {t("result.openOther")}
            </Button>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {t("result.validateHint")}
            </p>
          </m.aside>
        </div>

        {/* Floating action bar on phones/tablets. */}
        <m.div
          className="no-print glass border-line fixed inset-x-3 bottom-3 z-30 grid grid-cols-3 gap-1 rounded-2xl border p-1.5 shadow-[var(--shadow-lift)] lg:hidden [&_button]:h-11 [&_button]:px-2 [&_button]:text-xs"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={spring.gentle}
        >
          {actions}
        </m.div>
      </div>
    );
  }

  return (
    <div>
      <AnimatePresence mode="popLayout" initial={false}>
        {state.status === "reading" ? (
          <m.div
            key="reading"
            layoutId="viewer-surface"
            role="status"
            className="paper relative min-h-[320px] overflow-hidden rounded-2xl p-8"
            transition={spring.gentle}
          >
            <span className="sr-only">{t("drop.reading")}</span>
            <m.div
              className="bg-brass absolute inset-x-0 top-0 h-1 origin-left"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 0.9 }}
              transition={{ duration: 2.5, ease: ease.outExpo }}
            />
            <div className="flex items-center gap-3 text-sm font-medium">
              <ScanSearch className="text-brass size-5" strokeWidth={1.6} aria-hidden="true" />
              {t("drop.reading")}
            </div>
            <div className="mt-8 space-y-4" aria-hidden="true">
              <Skeleton className="h-8 w-1/3" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </m.div>
        ) : (
          <m.div key="drop">
            <Dropzone
              busy={false}
              onFile={(f, source) => void f.arrayBuffer().then((b) => open(b, source))}
            />
          </m.div>
        )}
      </AnimatePresence>

      <div ref={resultRef} tabIndex={-1} className="outline-none">
        <AnimatePresence>
          {state.status === "error" && (
            <m.div
              role="alert"
              className="border-destructive/30 bg-destructive-soft mt-4 rounded-xl border p-5"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0, x: [0, -6, 6, -3, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: duration.slow, ease: ease.outExpo }}
            >
              <p className="text-destructive flex gap-2 font-medium">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t(`errors.${state.error}`)}
              </p>
              {state.detail && (
                <details className="text-muted-foreground mt-2 text-sm">
                  <summary className="cursor-pointer">{t("errors.details")}</summary>
                  <code className="mt-1 block font-mono text-xs break-all">{state.detail}</code>
                </details>
              )}
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <div className="border-line mt-6 flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium">{t("drop.sampleTitle")}</p>
        <div className="flex flex-wrap gap-2">
          {SAMPLES.map((s) => (
            <Button key={s.file} variant="outline" size="sm" onClick={() => loadSample(s.file)}>
              {t(`drop.${s.key}`)}
            </Button>
          ))}
        </div>
      </div>
      <p className="text-muted-foreground mt-3 text-xs">
        {t("drop.download")}:{" "}
        {SAMPLES.map((s, i) => (
          <span key={s.file}>
            {i > 0 && " · "}
            <a href={`/samples/${s.file}`} download className="link-underline font-mono">
              {s.file}
            </a>
          </span>
        ))}
      </p>
    </div>
  );
}
