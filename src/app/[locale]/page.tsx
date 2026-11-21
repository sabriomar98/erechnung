import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import {
  ArrowRight,
  FileCheck2,
  FileCode2,
  FilePlus2,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { BMF_EINVOICE_URL, SITE_NAME, SITE_URL } from "@/config/site";
import { buttonVariants } from "@/components/ui/button";
import { Accordion } from "@/components/ds/accordion";
import { Chip, Container, Eyebrow, SectionHeader } from "@/components/ds/primitives";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { BlurInText } from "@/components/motion/blur-in-text";
import { Countdown } from "@/components/motion/countdown";
import { HeroInvoiceAnimation } from "@/components/motion/hero-invoice-animation";
import { Marquee } from "@/components/motion/marquee";
import { Reveal, RevealItem } from "@/components/motion/reveal";
import { Spotlight } from "@/components/motion/spotlight";
import { ValidatorMini, ViewerMini } from "@/components/home/bento-minis";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "home" });
  return pageMetadata({
    locale,
    href: "/",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

const FORMATS = [
  "XRechnung 3.0 · UBL",
  "XRechnung 3.0 · CII",
  "ZUGFeRD 2.x",
  "Factur-X",
  "EN 16931",
  "Peppol BIS 3.0",
  "KoSIT",
  "PDF/A-3",
];
const FAQ = ["1", "2", "3", "4"] as const;
const card = "paper spotlight h-full rounded-xl p-7";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "home" });
  const tc = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Toumaï Digital Solutions",
            url: SITE_URL,
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: absoluteUrl(locale, "/"),
            inLanguage: locale,
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((n) => ({
              "@type": "Question",
              name: t(`faq.q${n}`),
              acceptedAnswer: { "@type": "Answer", text: t(`faq.a${n}`) },
            })),
          },
        ]}
      />

      {/* HERO */}
      <section className="relative -mt-16 overflow-hidden pt-16">
        <div className="bg-dots pointer-events-none absolute inset-0" />
        <div className="aurora pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[min(1100px,140vw)] -translate-x-1/2" />
        <div className="grain pointer-events-none absolute inset-0" />
        <Container className="relative pt-14 pb-20 text-center sm:pt-24 lg:pb-24">
          <Chip className="mx-auto">
            <Sparkles className="text-brass size-3.5" strokeWidth={1.6} aria-hidden="true" />
            {t("badge")}
          </Chip>
          <BlurInText
            text={t("heroTitle")}
            className="text-display mx-auto mt-6 max-w-4xl font-semibold text-balance"
          />
          <p className="text-lead text-muted-foreground mx-auto mt-6 max-w-2xl">{t("heroText")}</p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/e-rechnung-viewer" className={buttonVariants({ size: "lg" })}>
              {t("heroCta")} <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              href="/e-rechnung-viewer"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              {t("heroSecondary")}
            </Link>
          </div>
          <ul className="text-muted-foreground mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {(["browser", "norm", "xr", "zf"] as const).map((k) => (
              <li key={k} className="flex items-center gap-1.5">
                <ShieldCheck className="text-success size-4" strokeWidth={1.6} aria-hidden="true" />
                {t(`proofs.${k}`)}
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-14 w-full max-w-[720px] [&_.hero-anim]:max-w-[720px]">
            <HeroInvoiceAnimation
              stampLabel={t("stamp")}
              title={t("anim.title")}
              fieldLabels={(["f1", "f2", "f3", "f4", "f5"] as const).map((k) => t(`anim.${k}`))}
            />
          </div>
        </Container>
      </section>

      {/* FORMATS */}
      <section aria-label={t("formatsLabel")} className="border-line border-y py-5">
        <Marquee
          items={FORMATS.map((f) => (
            <span key={f} className="text-muted-foreground text-sm font-medium">
              {f}
            </span>
          ))}
        />
      </section>

      {/* TOOLS BENTO */}
      <Container className="py-24">
        <Reveal>
          <RevealItem>
            <SectionHeader eyebrow={t("tools.eyebrow")} title={t("tools.title")} />
          </RevealItem>
          <div className="mt-12 grid gap-4 md:grid-cols-6">
            <RevealItem className="md:col-span-4">
              <Spotlight className={card}>
                <FileCode2 className="text-primary size-6" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="text-h3 mt-5 font-semibold">{t("tools.viewerTitle")}</h3>
                <p className="text-muted-foreground mt-2 max-w-md">{t("tools.viewerText")}</p>
                <ViewerMini />
                <Link
                  href="/e-rechnung-viewer"
                  className={cn(buttonVariants({ variant: "link" }), "mt-7")}
                >
                  {t("tools.open")} <ArrowRight aria-hidden="true" />
                </Link>
              </Spotlight>
            </RevealItem>
            <RevealItem className="md:col-span-2">
              <Spotlight className={card}>
                <div className="flex items-start justify-between">
                  <FileCheck2
                    className="text-success size-6"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <Chip>{t("tools.soon")}</Chip>
                </div>
                <h3 className="text-h3 mt-5 font-semibold">{t("tools.validatorTitle")}</h3>
                <p className="text-muted-foreground mt-2">{t("tools.validatorText")}</p>
                <ValidatorMini label={t("tools.validatorProof")} />
              </Spotlight>
            </RevealItem>
            <RevealItem className="md:col-span-2">
              <Spotlight className={card}>
                <div className="flex items-start justify-between">
                  <FilePlus2 className="text-brass size-6" strokeWidth={1.5} aria-hidden="true" />
                  <Chip>{t("tools.soon")}</Chip>
                </div>
                <h3 className="text-h3 mt-5 font-semibold">{t("tools.generatorTitle")}</h3>
                <p className="text-muted-foreground mt-2">{t("tools.generatorText")}</p>
              </Spotlight>
            </RevealItem>
            <RevealItem className="md:col-span-2">
              <Spotlight className={card}>
                <Lock className="text-primary size-6" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-5 text-4xl font-semibold tracking-tight">
                  <AnimatedNumber value={0} /> {t("tools.privacyUnit")}
                </p>
                <p className="text-muted-foreground mt-2">{t("tools.privacyText")}</p>
              </Spotlight>
            </RevealItem>
            <RevealItem className="md:col-span-2">
              <Spotlight className={card}>
                <Eyebrow>{t("tools.countdownTitle")}</Eyebrow>
                <div className="mt-5">
                  <Countdown
                    labels={{
                      days: t("tools.days"),
                      hours: t("tools.hours"),
                      minutes: t("tools.minutes"),
                    }}
                  />
                </div>
                <p className="text-muted-foreground mt-4 text-xs">{t("tools.countdownNote")}</p>
              </Spotlight>
            </RevealItem>
          </div>
        </Reveal>
      </Container>

      {/* LEGAL TIMELINE */}
      <section id="pflicht" className="border-line scroll-mt-24 border-t">
        <Container className="py-24">
          <Reveal>
            <RevealItem>
              <SectionHeader eyebrow={t("timelineEyebrow")} title={t("timelineTitle")} />
              <p className="text-muted-foreground mt-3 text-sm">{t("timelineStand")}</p>
            </RevealItem>
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {(["y2025", "y2027", "y2028"] as const).map((k, i) => (
                <RevealItem
                  key={k}
                  as="li"
                  className={cn("paper h-full rounded-xl p-7", i === 1 && "ring-brass/60 ring-2")}
                >
                  <p className="text-brass font-mono text-sm font-medium">
                    {t(`timeline.${k}Date`)}
                  </p>
                  <p className="mt-3 leading-relaxed">{t(`timeline.${k}`)}</p>
                </RevealItem>
              ))}
            </ol>
            <RevealItem>
              <p className="text-muted-foreground mt-8 max-w-3xl text-sm leading-relaxed">
                {t("timeline.exceptions")}{" "}
                <a
                  href={BMF_EINVOICE_URL}
                  target="_blank"
                  rel="noopener"
                  className="link-underline text-primary"
                >
                  {tc("officialSources")}
                </a>
              </p>
            </RevealItem>
          </Reveal>
        </Container>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-line border-t">
        <Container className="py-24">
          <Reveal>
            <RevealItem>
              <SectionHeader eyebrow={t("stepsEyebrow")} title={t("stepsTitle")} />
            </RevealItem>
            <ol className="mt-12 grid gap-10 md:grid-cols-3">
              {(["1", "2", "3"] as const).map((n) => (
                <RevealItem key={n} as="li">
                  <span className="bg-brass-soft text-brass inline-flex size-11 items-center justify-center rounded-full text-lg font-semibold">
                    {n}
                  </span>
                  <h3 className="text-h3 mt-4 font-semibold">{t(`steps.s${n}Title`)}</h3>
                  <p className="text-muted-foreground mt-2 leading-relaxed">{t(`steps.s${n}`)}</p>
                </RevealItem>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* KNOWLEDGE HUBS (German-only content) */}
      {locale === "de" && (
        <section className="border-line border-t">
          <Container className="py-24">
            <SectionHeader
              eyebrow="Wissen"
              title="Antworten auf die häufigsten Fragen zur E-Rechnung"
            />
            <ul className="mt-10 grid gap-4 md:grid-cols-3">
              {[
                [
                  "/ratgeber",
                  "Ratgeber",
                  "Pflicht 2027, Kleinunternehmer, Ausnahmen, Empfang – mit amtlichen Quellen.",
                ],
                [
                  "/fehlercodes",
                  "Fehlercodes",
                  "BR-DE-15 & Co.: Bedeutung, Ursache und korrigiertes XML.",
                ],
                ["/glossar", "Glossar", "XRechnung, ZUGFeRD, EN 16931, Leitweg-ID kurz erklärt."],
              ].map(([href, title, text]) => (
                <li key={href}>
                  <Link
                    href={href as never}
                    className="paper spotlight group hover:bg-accent/60 flex h-full flex-col rounded-xl p-6 transition-colors"
                  >
                    <span className="text-h3 font-semibold">{title}</span>
                    <span className="text-muted-foreground mt-2">{text}</span>
                    <span className="text-primary mt-4 inline-flex items-center gap-1 text-sm font-medium">
                      Ansehen{" "}
                      <ArrowRight
                        className="size-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* FAQ */}
      <section id="faq" className="border-line scroll-mt-24 border-t">
        <Container className="grid gap-10 py-24 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader eyebrow={t("faqEyebrow")} title={t("faqTitle")} />
          <Accordion items={FAQ.map((n) => ({ q: t(`faq.q${n}`), a: t(`faq.a${n}`) }))} />
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="border-line relative overflow-hidden border-t">
        <div className="aurora pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[min(1000px,140vw)] -translate-x-1/2" />
        <Container className="relative py-28 text-center">
          <h2 className="text-h1 mx-auto max-w-3xl font-semibold text-balance">{t("ctaTitle")}</h2>
          <Link href="/e-rechnung-viewer" className={cn(buttonVariants({ size: "lg" }), "mt-10")}>
            {t("ctaButton")} <ArrowRight aria-hidden="true" />
          </Link>
        </Container>
      </section>
    </>
  );
}
