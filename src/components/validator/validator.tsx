"use client";

import { CheckCircle2, FileUp, Loader2, OctagonAlert, TriangleAlert, Info } from "lucide-react";
import { useId, useRef, useState, type DragEvent } from "react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import type { Finding, FindingLevel, ValidationReport } from "@/lib/validator/types";
import { useValidator } from "./use-validator";

const MAX_BYTES = 10 * 1024 * 1024;

const LEVEL: Record<FindingLevel, { label: string; cls: string; Icon: typeof Info }> = {
  error: { label: "Fehler", cls: "bg-destructive-soft text-destructive", Icon: OctagonAlert },
  warning: { label: "Warnung", cls: "bg-warning-soft text-warning", Icon: TriangleAlert },
  information: { label: "Hinweis", cls: "bg-muted text-muted-foreground", Icon: Info },
};

const KIND: Record<string, string> = {
  "ubl-invoice": "UBL-Rechnung",
  "ubl-creditnote": "UBL-Gutschrift",
  cii: "CII-Rechnung",
};

type State =
  | { phase: "idle" }
  | { phase: "busy"; name: string }
  | { phase: "done"; name: string; report: ValidationReport }
  | { phase: "failed"; name: string; message: string };

/** `explained`: rule id (upper case) → slug of our error page. */
export function Validator({ explained }: { explained: Record<string, string> }) {
  const validate = useValidator();
  const inputId = useId();
  const [state, setState] = useState<State>({ phase: "idle" });
  const [dragging, setDragging] = useState(false);
  const run = useRef(0);

  const check = async (name: string, load: () => Promise<string>) => {
    const my = ++run.current;
    setState({ phase: "busy", name });
    try {
      const xml = await load();
      const report = await validate(xml);
      if (my === run.current) setState({ phase: "done", name, report });
    } catch (e) {
      if (my === run.current)
        setState({ phase: "failed", name, message: e instanceof Error ? e.message : String(e) });
    }
  };

  const onFile = (file: File) => {
    if (file.size > MAX_BYTES) {
      setState({ phase: "failed", name: file.name, message: "Die Datei ist größer als 10 MB." });
      return;
    }
    void check(file.name, async () => new TextDecoder("utf-8").decode(await file.arrayBuffer()));
  };
  const onSample = (url: string, name: string) =>
    void check(name, async () => {
      const r = await fetch(url);
      if (!r.ok) throw new Error("Beispiel konnte nicht geladen werden.");
      return r.text();
    });

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files?.[0];
    if (f) onFile(f);
  };

  return (
    <div className="space-y-6">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed px-6 py-10 text-center transition-colors ${
          dragging ? "bg-brass-soft border-brass" : "bg-card border-border"
        }`}
      >
        <FileUp className="text-brass size-9" strokeWidth={1.4} aria-hidden="true" />
        <div>
          <p className="text-lg font-semibold">XML-Rechnung hierher ziehen</p>
          <p className="text-muted-foreground mt-1 text-sm">
            XRechnung (UBL oder CII) oder ZUGFeRD-XML · bis 10 MB · wird nicht hochgeladen
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <label htmlFor={inputId} className={`${buttonVariants()} cursor-pointer`}>
            Datei auswählen
          </label>
          <input
            id={inputId}
            type="file"
            accept=".xml,text/xml,application/xml"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) onFile(f);
              e.target.value = "";
            }}
          />
        </div>
        <p className="text-muted-foreground text-sm">
          Kein Dokument zur Hand? Prüfen Sie ein Beispiel:{" "}
          <button
            type="button"
            className="text-primary underline"
            onClick={() =>
              onSample("/samples/beispiel-xrechnung-ubl.xml", "beispiel-xrechnung-ubl.xml")
            }
          >
            UBL
          </button>{" "}
          ·{" "}
          <button
            type="button"
            className="text-primary underline"
            onClick={() =>
              onSample("/samples/beispiel-xrechnung-cii.xml", "beispiel-xrechnung-cii.xml")
            }
          >
            CII
          </button>
        </p>
      </div>

      <div aria-live="polite">
        {state.phase === "busy" && (
          <p className="text-muted-foreground flex items-center gap-2 text-sm">
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Prüfe {state.name} …
            (beim ersten Mal werden die Prüfregeln geladen)
          </p>
        )}
        {state.phase === "failed" && (
          <Banner tone="error" title="Prüfung nicht möglich">
            {state.message}
          </Banner>
        )}
        {state.phase === "done" && (
          <Result name={state.name} report={state.report} explained={explained} />
        )}
      </div>
    </div>
  );
}

function Banner({
  tone,
  title,
  children,
}: {
  tone: "ok" | "error" | "warn";
  title: string;
  children?: React.ReactNode;
}) {
  const cls =
    tone === "ok"
      ? "bg-success-soft text-success"
      : tone === "warn"
        ? "bg-warning-soft text-warning"
        : "bg-destructive-soft text-destructive";
  const Icon = tone === "ok" ? CheckCircle2 : tone === "warn" ? TriangleAlert : OctagonAlert;
  return (
    <div
      className={`flex gap-3 rounded-xl p-4 ${cls}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        {children && <div className="mt-1 text-sm">{children}</div>}
      </div>
    </div>
  );
}

function Result({
  name,
  report: r,
  explained,
}: {
  name: string;
  report: ValidationReport;
  explained: Record<string, string>;
}) {
  const counts = {
    error: r.findings.filter((f) => f.level === "error").length,
    warning: r.findings.filter((f) => f.level === "warning").length,
    information: r.findings.filter((f) => f.level === "information").length,
  };
  return (
    <section className="space-y-5" aria-label={`Prüfergebnis für ${name}`}>
      {r.status === "not-xml" && (
        <Banner tone="error" title="Die Datei ist kein wohlgeformtes XML">
          <XsdList errors={r.xsd.errors} />
        </Banner>
      )}
      {r.status === "unsupported-root" && (
        <Banner tone="error" title="Das ist keine unterstützte E-Rechnung">
          Erwartet wird eine UBL-Rechnung (Invoice), eine UBL-Gutschrift (CreditNote) oder eine
          CII-Rechnung (CrossIndustryInvoice). Gefunden:{" "}
          {r.root ? `„${r.root}“` : "kein Wurzelelement"}.
        </Banner>
      )}
      {r.status === "unknown-profile" && (
        <Banner tone="warn" title="Unbekannte Spezifikationskennung (BT-24)">
          Der Validator prüft XRechnung 3.0 (Standard, Extension, CVD) und reine EN 16931. Ihre
          Datei nennt: <code className="break-all">{r.customizationId ?? "keine Kennung"}</code>.
          Für ZUGFeRD-Profile ohne XRechnung-Kennung ist dieser Prüfer nicht gedacht.
        </Banner>
      )}
      {r.status === "xsd-invalid" && (
        <Banner tone="error" title="Die Struktur entspricht nicht dem XML-Schema">
          <p>
            Die Regelprüfung wird – wie beim offiziellen KoSIT-Validator – erst durchgeführt, wenn
            die Struktur stimmt.
          </p>
          <XsdList errors={r.xsd.errors} />
        </Banner>
      )}
      {r.status === "valid" && (
        <Banner tone="ok" title="Keine Fehler gefunden">
          Die Rechnung erfüllt {r.scenario}.
          {counts.warning + counts.information > 0 &&
            ` Es gibt ${counts.warning} Warnung(en) und ${counts.information} Hinweis(e).`}
        </Banner>
      )}
      {r.status === "invalid" && (
        <Banner tone="error" title={`${counts.error} Fehler gefunden`}>
          Die Rechnung verstößt gegen {r.scenario}. Zusätzlich: {counts.warning} Warnung(en),{" "}
          {counts.information} Hinweis(e).
        </Banner>
      )}

      {r.scenario && (
        <dl className="text-muted-foreground grid gap-x-6 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
          <dt className="font-medium">Datei</dt>
          <dd className="break-all">{name}</dd>
          <dt className="font-medium">Format</dt>
          <dd>{r.kind ? KIND[r.kind] : "–"}</dd>
          <dt className="font-medium">Geprüft gegen</dt>
          <dd>{r.scenario}</dd>
          <dt className="font-medium">Regelwerk</dt>
          <dd>{r.source}</dd>
          <dt className="font-medium">Dauer</dt>
          <dd>{r.ms} ms</dd>
        </dl>
      )}

      {(["error", "warning", "information"] as const).map((lv) => {
        const list = r.findings.filter((f) => f.level === lv);
        if (!list.length) return null;
        return (
          <div key={lv}>
            <h3 className="text-h3 font-semibold">
              {LEVEL[lv].label}
              {lv === "error" ? "" : lv === "warning" ? "en" : "e"} ({list.length})
            </h3>
            <ul className="mt-3 space-y-3">
              {list.map((f, i) => (
                <FindingItem key={`${f.id}-${i}`} f={f} slug={explained[f.id.toUpperCase()]} />
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}

function XsdList({ errors }: { errors: { message: string; line: number | null }[] }) {
  return (
    <ul className="mt-2 list-disc space-y-1 pl-5">
      {errors.map((e, i) => (
        <li key={i} className="break-words">
          {e.line ? `Zeile ${e.line}: ` : ""}
          {e.message}
        </li>
      ))}
    </ul>
  );
}

function FindingItem({ f, slug }: { f: Finding; slug?: string }) {
  const { cls, Icon, label } = LEVEL[f.level];
  return (
    <li className="bg-card rounded-xl border p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${cls}`}
        >
          <Icon className="size-3.5" aria-hidden="true" /> {label}
        </span>
        <code className="font-mono text-sm font-semibold">{f.id}</code>
        {slug && (
          <Link
            href={{ pathname: "/fehlercodes/[code]", params: { code: slug } }}
            className="text-primary text-sm underline"
          >
            Erklärung &amp; Lösung
          </Link>
        )}
      </div>
      <p className="mt-2 text-sm" lang="en">
        {f.message.replace(/^\[[^\]]+\]\s*-?\s*/, "")}
      </p>
      {f.location && (
        <p className="text-muted-foreground mt-2 font-mono text-xs break-all">
          {f.location.replace(/Q\{[^}]*\}/g, "")}
        </p>
      )}
    </li>
  );
}
