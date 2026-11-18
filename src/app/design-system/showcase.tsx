"use client";

import { toast } from "sonner";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion } from "@/components/ds/accordion";
import { Chip, Eyebrow, Paper, SectionHeader, Skeleton } from "@/components/ds/primitives";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { BlurInText } from "@/components/motion/blur-in-text";
import { HeroInvoiceAnimation } from "@/components/motion/hero-invoice-animation";
import { Marquee } from "@/components/motion/marquee";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Spotlight } from "@/components/motion/spotlight";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { Dropzone } from "@/components/viewer/dropzone";
import { duration, ease, spring, stagger, distance } from "@/lib/motion";

const COLORS = [
  "background",
  "foreground",
  "card",
  "primary",
  "primary-foreground",
  "secondary",
  "muted",
  "muted-foreground",
  "accent",
  "brass",
  "brass-soft",
  "success",
  "success-soft",
  "warning",
  "warning-soft",
  "destructive",
  "destructive-soft",
  "border",
  "line-strong",
  "ring",
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-line border-t py-12">
      <h2 className="text-brass mb-6 font-mono text-sm">{title}</h2>
      {children}
    </section>
  );
}

export function Showcase() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8">
      <header className="flex items-start justify-between gap-6">
        <SectionHeader
          as="h1"
          eyebrow="Intern · nicht indexiert"
          title="Design System — Papier & Siegel"
          lead="Alle Tokens, Komponenten und Bewegungen. Neue Seiten verwenden ausschließlich diese Bausteine."
        />
        <ThemeSwitch />
      </header>

      <Block title="Farben (OKLCH, AA geprüft in src/styles/contrast.test.ts)">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5">
          {COLORS.map((c) => (
            <div key={c} className="border-line overflow-hidden rounded-lg border">
              <div className="h-14" style={{ background: `var(--${c})` }} />
              <p className="px-2 py-1.5 font-mono text-[11px]">--{c}</p>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Typografie (Inter opsz + JetBrains Mono, fluide Skala)">
        <div className="space-y-4">
          <p className="text-display font-semibold">Display</p>
          <p className="text-h1 font-semibold">Headline 1</p>
          <p className="text-h2 font-semibold">Headline 2</p>
          <p className="text-h3 font-semibold">Headline 3</p>
          <p className="text-lead text-muted-foreground max-w-2xl">
            Lead — Öffnen Sie XRechnung- und ZUGFeRD-Dateien in Sekunden als klare Rechnung.
          </p>
          <p className="max-w-2xl leading-relaxed">
            Body — Fließtext mit großzügigem Zeilenabstand und kontrollierter Zeilenlänge.
          </p>
          <Eyebrow>Eyebrow</Eyebrow>
          <p className="font-mono text-sm">{"<cbc:ID>RE-2026-0042</cbc:ID>"} · BR-DE-15</p>
        </div>
      </Block>

      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-3">
          <Button>
            Primär <ArrowRight />
          </Button>
          <Button variant="outline">Outline</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
          <Button disabled>Disabled</Button>
          <Button size="sm">Small</Button>
          <Button size="lg">Large</Button>
          <Button size="icon" aria-label="Bestätigen">
            <Check />
          </Button>
        </div>
      </Block>

      <Block title="Flächen, Chips, Skeletons">
        <div className="grid gap-4 md:grid-cols-3">
          <Paper className="p-6">Paper — warme Karte, Haarlinie, weiche Schatten</Paper>
          <Spotlight className="paper spotlight rounded-xl p-6">
            Spotlight — Licht folgt dem Mauszeiger
          </Spotlight>
          <Paper className="space-y-3 p-6">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </Paper>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Chip>Chip</Chip>
          <Chip className="text-success">gültig</Chip>
          <Chip className="text-warning">Warnung</Chip>
          <Chip className="text-destructive">Fehler</Chip>
        </div>
      </Block>

      <Block title="Toasts (sonner) und Akkordeon">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" onClick={() => toast.success("Link kopiert")}>
              Erfolg
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.error("Datei konnte nicht gelesen werden")}
            >
              Fehler
            </Button>
          </div>
          <Accordion
            items={[
              { q: "Frage eins?", a: "Antwort eins." },
              { q: "Frage zwei?", a: "Antwort zwei." },
            ]}
          />
        </div>
      </Block>

      <Block title="Bewegung — Tokens (src/lib/motion.ts)">
        <pre className="bg-muted overflow-x-auto rounded-xl p-4 font-mono text-xs">
          {JSON.stringify({ duration, ease, spring, stagger, distance }, null, 2)}
        </pre>
      </Block>

      <Block title="Bewegung — Komponenten">
        <div className="space-y-12">
          <BlurInText
            as="p"
            text="Blur-in: Wort für Wort scharf."
            className="text-h2 font-semibold"
          />
          <p className="text-4xl font-semibold">
            <AnimatedNumber value={2593} /> € (Zähler)
          </p>
          <Reveal className="grid gap-3 sm:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <RevealItem key={n}>
                <Paper className="p-6">Reveal {n}</Paper>
              </RevealItem>
            ))}
          </Reveal>
          <Marquee
            items={["XRechnung", "ZUGFeRD", "Factur-X", "EN 16931", "Peppol"].map((f) => (
              <span key={f} className="text-muted-foreground text-sm">
                {f}
              </span>
            ))}
          />
          <HeroInvoiceAnimation />
          <Dropzone busy={false} onFile={(f) => toast(`Datei: ${f.name}`)} />
        </div>
      </Block>

      <Block title="Regeln">
        <ul className="text-muted-foreground list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
          <li>Nur transform/opacity animieren (filter: blur nur beim Titel-Einstieg).</li>
          <li>
            prefers-reduced-motion: MotionConfig reducedMotion=&quot;user&quot; + CSS-Fallbacks.
          </li>
          <li>Endlosschleifen pausieren außerhalb des Viewports (useInView).</li>
          <li>Keine Werte im Code: Farben = CSS-Tokens, Bewegung = lib/motion.ts.</li>
          <li>
            Die Rechnung bleibt auch im Dark Mode ein helles Blatt Papier
            (data-theme=&quot;light&quot;).
          </li>
        </ul>
      </Block>
    </div>
  );
}
