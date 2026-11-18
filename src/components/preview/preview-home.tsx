"use client";

// Design-direction mockup of the home page (internal, noindex). Copy is hard-coded German on
// purpose: it is a visual proposal; the chosen direction will be rebuilt on messages + tokens.

import { m } from "motion/react";
import {
  ArrowRight,
  FileCheck2,
  FileCode2,
  FilePlus2,
  Lock,
  ScanSearch,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { BlurInText } from "@/components/motion/blur-in-text";
import { Countdown } from "@/components/motion/countdown";
import { HeroInvoiceAnimation } from "@/components/motion/hero-invoice-animation";
import { Marquee } from "@/components/motion/marquee";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { ScrollHeader } from "@/components/motion/scroll-header";
import { Spotlight } from "@/components/motion/spotlight";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { duration, ease } from "@/lib/motion";

type Variant = "a" | "b";

const FORMATS = [
  "XRechnung 3.0 · UBL",
  "XRechnung 3.0 · CII",
  "ZUGFeRD 2.x",
  "Factur-X",
  "EN 16931",
  "Peppol BIS 3.0",
  "KoSIT-Regeln",
  "PDF/A-3",
];

const STEPS = [
  { title: "Datei ablegen", text: "XML oder PDF in das Feld ziehen. Nichts wird hochgeladen." },
  {
    title: "Lesen & prüfen",
    text: "Wir zeigen die Rechnung lesbar an und prüfen sie nach den offiziellen Regeln.",
  },
  {
    title: "Weiterarbeiten",
    text: "Als PDF speichern, Fehler beheben oder direkt eine korrekte E-Rechnung erstellen.",
  },
];

export function PreviewHome({
  variant,
  fontClassName,
}: {
  variant: Variant;
  fontClassName?: string;
}) {
  // System preference (server snapshot: light) unless the visitor toggled explicitly.
  const systemDark = useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => false,
  );
  const [override, setOverride] = useState<"light" | "dark" | null>(null);
  const theme = override ?? (systemDark ? "dark" : "light");
  const A = variant === "a";

  const card = A
    ? "hairline rounded-xl bg-[var(--bg-elev)]"
    : "rounded-[22px] bg-[var(--bg-elev)] shadow-[var(--shadow)] border border-[var(--line)]";
  const eyebrow = A
    ? "font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--fg-muted)]"
    : "text-[12px] font-semibold tracking-[0.12em] uppercase text-[var(--accent)]";

  return (
    <MotionProvider>
      <div
        className={`dir-${variant} ${fontClassName ?? ""} min-h-dvh antialiased`}
        data-theme={theme}
      >
        <ScrollHeader>
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5">
            <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight">
              <span
                className={`inline-flex size-8 items-center justify-center ${A ? "rounded-lg" : "rounded-full"}`}
                style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
              >
                <ScanSearch className="size-4" strokeWidth={1.8} />
              </span>
              E-Rechnungslupe
            </a>
            <nav
              className="hidden items-center gap-7 text-sm text-[var(--fg-muted)] md:flex"
              aria-label="Hauptnavigation"
            >
              {["Viewer", "Validator", "Generator", "Ratgeber"].map((l) => (
                <a key={l} href="#tools" className="link-underline hover:text-[var(--fg)]">
                  {l}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle
                theme={theme}
                onToggle={() => setOverride(theme === "dark" ? "light" : "dark")}
                label="Farbschema wechseln"
              />
              <a
                href="#"
                className={`btn-press btn-sheen hidden h-9 items-center gap-1.5 px-4 text-sm font-medium sm:inline-flex ${A ? "rounded-lg" : "rounded-full"}`}
                style={{ background: "var(--brand)", color: "var(--brand-fg)" }}
              >
                Datei öffnen <ArrowRight className="size-3.5" />
              </a>
            </div>
          </div>
        </ScrollHeader>

        {/* HERO */}
        <section className="relative overflow-hidden">
          <div className={`pointer-events-none absolute inset-0 ${A ? "bg-grid" : "bg-dots"}`} />
          <div className="aurora pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[1100px] -translate-x-1/2" />
          {!A && <div className="grain pointer-events-none absolute inset-0" />}
          <div
            className={`relative mx-auto grid max-w-[1200px] gap-12 px-5 pt-16 pb-20 sm:pt-24 lg:pb-28 ${
              A ? "items-center lg:grid-cols-[1.05fr_1fr]" : "text-center"
            }`}
          >
            <div className={A ? "" : "mx-auto max-w-3xl"}>
              <m.p
                className={`inline-flex items-center gap-2 px-3 py-1 text-xs ${A ? "hairline rounded-full font-mono" : "rounded-full border border-[var(--line)] bg-[var(--bg-elev)]"}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: duration.slow, ease: ease.outExpo }}
              >
                <Sparkles className="size-3.5 text-[var(--accent)]" strokeWidth={1.6} />
                Pflicht ab 1. Januar 2027 – jetzt vorbereiten
              </m.p>
              <BlurInText
                text="E‑Rechnungen lesen. Prüfen. Erstellen."
                className={`mt-6 font-semibold text-balance ${
                  A
                    ? "text-[clamp(2.5rem,5.6vw,4.6rem)] leading-[1.02] tracking-[-0.045em]"
                    : "text-[clamp(2.6rem,6.4vw,5.4rem)] leading-[1] tracking-[-0.05em]"
                }`}
              />
              <m.p
                className={`mt-6 text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-[var(--fg-muted)] ${A ? "max-w-xl" : "mx-auto max-w-2xl"}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: duration.slow }}
              >
                XRechnung und ZUGFeRD verständlich anzeigen, nach den offiziellen KoSIT-Regeln
                prüfen und korrekt erstellen. Kostenlos, ohne Konto – Ihre Datei verlässt Ihren
                Browser nicht.
              </m.p>
              <div
                className={`mt-9 flex flex-wrap items-center gap-3 ${A ? "" : "justify-center"}`}
              >
                <a
                  href="#"
                  className={`btn-press btn-sheen inline-flex h-12 items-center gap-2 px-6 font-medium ${A ? "rounded-xl" : "rounded-full"}`}
                  style={{
                    background: "var(--brand)",
                    color: "var(--brand-fg)",
                    boxShadow: "var(--shadow)",
                  }}
                >
                  E-Rechnung öffnen <ArrowRight className="size-4" />
                </a>
                <a
                  href="#"
                  className={`btn-press hairline inline-flex h-12 items-center gap-2 bg-[var(--bg-elev)] px-6 font-medium ${A ? "rounded-xl" : "rounded-full"}`}
                >
                  Datei prüfen
                </a>
              </div>
              <ul
                className={`mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--fg-muted)] ${A ? "font-mono text-[12px]" : "justify-center"}`}
              >
                {["100 % im Browser", "EN 16931", "XRechnung 3.x", "ZUGFeRD 2.x"].map((p) => (
                  <li key={p} className="flex items-center gap-1.5">
                    <ShieldCheck className="size-4 text-[var(--ok)]" strokeWidth={1.6} /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={A ? "" : "mx-auto mt-4 w-full max-w-[720px] [&_.hero-anim]:max-w-[720px]"}
            >
              <HeroInvoiceAnimation />
            </div>
          </div>
        </section>

        {/* FORMATS MARQUEE */}
        <section aria-label="Unterstützte Formate" className="border-y border-[var(--line)] py-5">
          <Marquee
            items={FORMATS.map((f) => (
              <span
                key={f}
                className={`text-sm text-[var(--fg-muted)] ${A ? "font-mono" : "font-medium"}`}
              >
                {f}
              </span>
            ))}
          />
        </section>

        {/* BENTO */}
        <section id="tools" className="mx-auto max-w-[1200px] px-5 py-24">
          <Reveal>
            <RevealItem>
              <p className={eyebrow}>Drei Werkzeuge, ein Ablauf</p>
              <h2 className="mt-3 max-w-2xl text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-balance">
                Alles, was Sie für die E&#8209;Rechnung brauchen – präzise und sofort.
              </h2>
            </RevealItem>
            <div className="mt-12 grid gap-4 md:grid-cols-6">
              <RevealItem className="md:col-span-4">
                <Spotlight className={`${card} h-full p-7`}>
                  <FileCode2 className="size-6 text-[var(--brand)]" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">Viewer</h3>
                  <p className="mt-2 max-w-md text-[var(--fg-muted)]">
                    XML wird zur lesbaren Rechnung: Absender, Positionen, Steuern, Bankverbindung.
                    Als PDF speichern oder drucken.
                  </p>
                  <div className="mini-doc mt-7 grid grid-cols-[auto_1fr] items-center gap-4">
                    <span
                      className={`px-2 py-1 text-xs ${A ? "font-mono" : ""} hairline rounded-md`}
                    >
                      {"<Invoice/>"}
                    </span>
                    <div className="space-y-2">
                      {[92, 74, 84].map((w, i) => (
                        <m.div
                          key={w}
                          className="h-2 origin-left rounded-full"
                          style={{ width: `${w}%`, background: "var(--line-strong)" }}
                          initial={{ scaleX: 0 }}
                          whileInView={{ scaleX: 1 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.2 + i * 0.12,
                            duration: duration.story,
                            ease: ease.outExpo,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </Spotlight>
              </RevealItem>
              <RevealItem className="md:col-span-2">
                <Spotlight className={`${card} h-full p-7`}>
                  <FileCheck2 className="size-6 text-[var(--ok)]" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">Validator</h3>
                  <p className="mt-2 text-[var(--fg-muted)]">
                    Offizielle Regeln von KoSIT und EN 16931 – mit Erklärung jedes Fehlers.
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <svg viewBox="0 0 64 64" className="size-16 -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="27"
                        fill="none"
                        stroke="var(--line)"
                        strokeWidth="6"
                      />
                      <m.circle
                        cx="32"
                        cy="32"
                        r="27"
                        fill="none"
                        stroke="var(--ok)"
                        strokeWidth="6"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: duration.story * 2, ease: ease.outExpo }}
                      />
                    </svg>
                    <p className="text-sm leading-snug">
                      <span className={`text-2xl font-semibold ${A ? "font-mono" : ""}`}>
                        <AnimatedNumber value={86} />
                        /86
                      </span>
                      <br />
                      <span className="text-[var(--fg-muted)]">
                        Testfälle identisch mit dem KoSIT-Validator
                      </span>
                    </p>
                  </div>
                </Spotlight>
              </RevealItem>
              <RevealItem className="md:col-span-2">
                <Spotlight className={`${card} h-full p-7`}>
                  <FilePlus2 className="size-6 text-[var(--accent)]" strokeWidth={1.5} />
                  <h3 className="mt-5 text-xl font-semibold tracking-tight">Generator</h3>
                  <p className="mt-2 text-[var(--fg-muted)]">
                    Formular ausfüllen, XRechnung oder ZUGFeRD erhalten – automatisch geprüft.
                  </p>
                </Spotlight>
              </RevealItem>
              <RevealItem className="md:col-span-2">
                <Spotlight className={`${card} h-full p-7`}>
                  <Lock className="size-6 text-[var(--brand)]" strokeWidth={1.5} />
                  <p
                    className={`mt-5 text-4xl font-semibold tracking-tight ${A ? "font-mono" : ""}`}
                  >
                    <AnimatedNumber value={0} /> Bytes
                  </p>
                  <p className="mt-2 text-[var(--fg-muted)]">
                    werden hochgeladen. Alles läuft lokal in Ihrem Browser.
                  </p>
                </Spotlight>
              </RevealItem>
              <RevealItem className="md:col-span-2">
                <Spotlight className={`${card} h-full p-7`}>
                  <p className={eyebrow}>Bis zur Ausstellungspflicht*</p>
                  <div className="mt-5">
                    <Countdown labels={{ days: "Tage", hours: "Std.", minutes: "Min." }} />
                  </div>
                  <p className="mt-4 text-xs text-[var(--fg-muted)]">
                    *1.1.2027 für Unternehmen mit mehr als 800.000 € Vorjahresumsatz.
                  </p>
                </Spotlight>
              </RevealItem>
            </div>
          </Reveal>
        </section>

        {/* HOW IT WORKS */}
        <section className="border-t border-[var(--line)]">
          <div className="mx-auto max-w-[1200px] px-5 py-24">
            <Reveal>
              <RevealItem>
                <p className={eyebrow}>So funktioniert&apos;s</p>
                <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.035em]">
                  In drei Schritten zur sicheren E&#8209;Rechnung.
                </h2>
              </RevealItem>
              <ol className="mt-12 grid gap-8 md:grid-cols-3">
                {STEPS.map((s, i) => (
                  <RevealItem key={s.title}>
                    <li className={A ? "border-t border-[var(--line-strong)] pt-6" : ""}>
                      <span
                        className={
                          A
                            ? "font-mono text-sm text-[var(--brand)]"
                            : "inline-flex size-11 items-center justify-center rounded-full text-lg font-semibold"
                        }
                        style={
                          A
                            ? undefined
                            : { background: "var(--accent-soft)", color: "var(--accent)" }
                        }
                      >
                        {A ? `0${i + 1}` : i + 1}
                      </span>
                      <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.title}</h3>
                      <p className="mt-2 leading-relaxed text-[var(--fg-muted)]">{s.text}</p>
                    </li>
                  </RevealItem>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden border-t border-[var(--line)]">
          <div className="aurora pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[1000px] -translate-x-1/2" />
          <div className="relative mx-auto max-w-[1200px] px-5 py-28 text-center">
            <h2 className="mx-auto max-w-3xl text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">
              Ihre nächste E&#8209;Rechnung ist nur einen Klick entfernt.
            </h2>
            <a
              href="#"
              className={`btn-press btn-sheen mt-10 inline-flex h-12 items-center gap-2 px-7 font-medium ${A ? "rounded-xl" : "rounded-full"}`}
              style={{
                background: "var(--brand)",
                color: "var(--brand-fg)",
                boxShadow: "var(--shadow)",
              }}
            >
              Jetzt kostenlos öffnen <ArrowRight className="size-4" />
            </a>
          </div>
        </section>

        <footer className="border-t border-[var(--line)]">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-[var(--fg-muted)]">
            <p>
              <strong className="text-[var(--fg)]">Keine Steuerberatung.</strong> Angaben ohne
              Gewähr.
            </p>
            <p className={A ? "font-mono text-xs" : ""}>
              Designvorschlag {variant.toUpperCase()} · intern
            </p>
          </div>
        </footer>
      </div>
    </MotionProvider>
  );
}
