"use client";

import { AnimatePresence, m, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { duration, ease, spring } from "@/lib/motion";

// The product story in ~6 s: a paper invoice lands, its fields light up one by one and each
// becomes a line of structured XML, then a compliance stamp lands. Loops only while visible.
// Colours come from CSS variables (--ha-*) so every theme/direction can skin it.

type Field = {
  label: string;
  value: string;
  bt: string;
  tag: string;
  xmlValue: string;
  attr?: string;
};

const FIELDS: Field[] = [
  {
    label: "Rechnungsnr.",
    value: "RE-2026-0042",
    bt: "BT-1",
    tag: "cbc:ID",
    xmlValue: "RE-2026-0042",
  },
  { label: "Datum", value: "16.11.2026", bt: "BT-2", tag: "cbc:IssueDate", xmlValue: "2026-11-16" },
  {
    label: "Leitweg-ID",
    value: "04011000-12345-03",
    bt: "BT-10",
    tag: "cbc:BuyerReference",
    xmlValue: "04011000-12345-03",
  },
  { label: "Umsatzsteuer", value: "19 %", bt: "BT-119", tag: "cbc:Percent", xmlValue: "19" },
  {
    label: "Gesamt brutto",
    value: "2.593,49 €",
    bt: "BT-112",
    tag: "cbc:TaxInclusiveAmount",
    attr: 'currencyID="EUR"',
    xmlValue: "2593.49",
  },
];

const STEP_MS = 520;
const FIRST_FIELD_MS = 900;
const HOLD_MS = 2200;
const STAMP_STEP = FIELDS.length + 1;

export function HeroInvoiceAnimation({
  stampLabel = "EN 16931 konform",
  title = "Rechnung",
  fieldLabels,
}: {
  stampLabel?: string;
  title?: string;
  /** Localized labels for the five fields, in order. */
  fieldLabels?: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduce = useReducedMotion();
  // step 0 = paper only, 1..N = fields lit, N+1 = stamp.
  const [step, setStep] = useState(reduce ? STAMP_STEP : 0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    // Every state change is scheduled (never set synchronously inside the effect).
    const timers: ReturnType<typeof setTimeout>[] = [setTimeout(() => setStep(0), 0)];
    FIELDS.forEach((_, i) =>
      timers.push(setTimeout(() => setStep(i + 1), FIRST_FIELD_MS + i * STEP_MS)),
    );
    const stampAt = FIRST_FIELD_MS + FIELDS.length * STEP_MS + 300;
    timers.push(setTimeout(() => setStep(STAMP_STEP), stampAt));
    timers.push(setTimeout(() => setCycle((c) => c + 1), stampAt + HOLD_MS));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce, cycle]);

  const shown = reduce ? STAMP_STEP : step;

  return (
    <div
      ref={ref}
      className="hero-anim relative mx-auto aspect-[6/5] w-full max-w-[560px] select-none"
      aria-hidden="true"
    >
      {/* Paper invoice */}
      <m.div
        key={`paper-${cycle}`}
        className="absolute top-[2%] left-0 w-[66%] rounded-xl p-[5%] text-[clamp(9px,1.6vw,12px)]"
        style={{
          background: "var(--ha-paper)",
          color: "var(--ha-ink)",
          boxShadow: "var(--ha-shadow)",
          border: "1px solid var(--ha-border)",
        }}
        initial={reduce ? false : { opacity: 0, y: 24, rotate: -4, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, rotate: -1.5, scale: 1 }}
        transition={{ duration: duration.story, ease: ease.outExpo }}
      >
        <div className="mb-[6%] flex items-center justify-between">
          <span className="font-semibold tracking-tight" style={{ fontSize: "1.35em" }}>
            {title}
          </span>
          <span
            className="h-[0.6em] w-[22%] rounded-full"
            style={{ background: "var(--ha-muted)" }}
          />
        </div>
        <ul className="space-y-[0.55em]">
          {FIELDS.map((f, i) => {
            const lit = shown >= i + 1;
            return (
              <li
                key={f.bt}
                className="relative flex items-center justify-between gap-2 rounded-md px-[0.5em] py-[0.3em]"
              >
                <m.span
                  className="absolute inset-0 rounded-md"
                  style={{
                    background: "var(--ha-hl)",
                    boxShadow: "inset 0 0 0 1px var(--ha-hl-border)",
                  }}
                  initial={false}
                  animate={{ opacity: lit ? 1 : 0, scale: lit ? 1 : 0.97 }}
                  transition={spring.gentle}
                />
                <span className="relative opacity-70">{fieldLabels?.[i] ?? f.label}</span>
                <span className="relative font-medium tabular-nums">{f.value}</span>
                <m.span
                  className="absolute -top-[0.9em] -right-[0.4em] rounded px-[0.35em] font-mono text-[0.75em]"
                  style={{ background: "var(--ha-tag-bg)", color: "var(--ha-tag-fg)" }}
                  initial={false}
                  animate={{ opacity: lit ? 1 : 0, y: lit ? 0 : 4 }}
                  transition={{ duration: duration.base, ease: ease.outExpo }}
                >
                  {f.bt}
                </m.span>
              </li>
            );
          })}
        </ul>
        <div className="mt-[7%] space-y-[0.5em]">
          {[78, 64, 70].map((w) => (
            <div
              key={w}
              className="h-[0.5em] rounded-full"
              style={{ width: `${w}%`, background: "var(--ha-muted)" }}
            />
          ))}
        </div>
      </m.div>

      {/* Structured XML */}
      <m.div
        className="absolute right-0 bottom-0 w-[64%] overflow-hidden rounded-xl font-mono text-[clamp(8px,1.35vw,11px)] leading-[1.75]"
        style={{
          background: "var(--ha-code-bg)",
          color: "var(--ha-code-fg)",
          boxShadow: "var(--ha-shadow)",
          border: "1px solid var(--ha-code-border)",
        }}
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: shown >= 1 ? 1 : 0, y: shown >= 1 ? 0 : 16 }}
        transition={{ duration: duration.slow, ease: ease.outExpo }}
      >
        <div
          className="flex items-center gap-1.5 border-b px-[4%] py-[2.5%]"
          style={{ borderColor: "var(--ha-code-border)" }}
        >
          {[0, 1, 2].map((d) => (
            <span
              key={d}
              className="size-[0.7em] rounded-full"
              style={{ background: "var(--ha-code-dot)" }}
            />
          ))}
          <span className="ml-2 opacity-60">xrechnung.xml</span>
        </div>
        <div className="px-[4%] py-[3%] whitespace-nowrap">
          <div className="opacity-60">{"<ubl:Invoice …>"}</div>
          {FIELDS.map((f, i) => (
            <m.div
              key={f.tag}
              className="pl-[1.2em]"
              initial={false}
              animate={{ opacity: shown >= i + 1 ? 1 : 0, x: shown >= i + 1 ? 0 : -6 }}
              transition={{ duration: duration.base, ease: ease.outExpo }}
            >
              <span style={{ color: "var(--ha-xml-tag)" }}>{`<${f.tag}`}</span>
              {f.attr && <span style={{ color: "var(--ha-xml-attr)" }}>{` ${f.attr}`}</span>}
              <span style={{ color: "var(--ha-xml-tag)" }}>{">"}</span>
              <span style={{ color: "var(--ha-xml-value)" }}>{f.xmlValue}</span>
              <span style={{ color: "var(--ha-xml-tag)" }}>{`</${f.tag}>`}</span>
            </m.div>
          ))}
          <div className="opacity-60">{"</ubl:Invoice>"}</div>
        </div>
      </m.div>

      {/* Compliance stamp */}
      <AnimatePresence>
        {shown >= STAMP_STEP && (
          <m.div
            key={`stamp-${cycle}`}
            className="absolute top-[30%] right-[4%] flex items-center gap-[0.4em] rounded-lg px-[0.9em] py-[0.45em] text-[clamp(10px,1.7vw,14px)] font-semibold tracking-tight"
            style={{
              color: "var(--ha-stamp)",
              border: "2px solid var(--ha-stamp)",
              background: "var(--ha-stamp-bg)",
              boxShadow: "var(--ha-stamp-shadow)",
            }}
            initial={reduce ? false : { opacity: 0, scale: 1.8, rotate: -14 }}
            animate={{ opacity: 1, scale: 1, rotate: -7 }}
            exit={{ opacity: 0, transition: { duration: duration.base } }}
            transition={spring.bouncy}
          >
            <svg
              viewBox="0 0 16 16"
              className="size-[1.1em]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
            >
              <path d="m3 8.5 3.2 3L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {stampLabel}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
