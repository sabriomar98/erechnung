import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { GLOSSARY } from "@/content/glossary";
import { Container, SectionHeader } from "@/components/ds/primitives";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).locale !== "de") return {};
  return pageMetadata({
    locale: "de",
    href: "/glossar",
    title: "Glossar E-Rechnung: XRechnung, ZUGFeRD, EN 16931 erklärt",
    description:
      "Glossar zur E-Rechnung: XRechnung, ZUGFeRD, EN 16931, CIUS, UBL, CII, Peppol, Leitweg-ID und GoBD kurz und verständlich erklärt.",
    kicker: "Glossar",
  });
}

export default async function Glossar({ params }: Props) {
  if ((await params).locale !== "de") notFound();
  const sorted = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, "de"));
  return (
    <Container className="py-12 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "DefinedTermSet",
          name: "Glossar E-Rechnung",
          url: absoluteUrl("de", "/glossar"),
          inLanguage: "de",
          hasDefinedTerm: sorted.map((t) => ({
            "@type": "DefinedTerm",
            name: t.term,
            description: t.short,
            url: `${absoluteUrl("de", "/glossar")}#${t.id}`,
            inDefinedTermSet: absoluteUrl("de", "/glossar"),
          })),
        }}
      />
      <Breadcrumbs locale="de" items={[{ label: "Glossar", href: "/glossar" }]} />
      <div className="mt-8">
        <SectionHeader
          as="h1"
          eyebrow="Glossar"
          title="E-Rechnung: die wichtigsten Begriffe"
          lead="Kurz erklärt – mit Links zu den passenden Ratgebern und Werkzeugen."
        />
      </div>
      <dl className="mt-12 grid max-w-4xl gap-4">
        {sorted.map((t) => (
          <div key={t.id} id={t.id} className="paper scroll-mt-24 rounded-xl p-6">
            <dt className="text-h3 font-semibold">{t.term}</dt>
            <dd className="mt-2 leading-relaxed">
              <p className="text-foreground">{t.short}</p>
              {t.more && <p className="text-muted-foreground mt-2">{t.more}</p>}
              {t.link && (
                <p className="mt-3">
                  <Link href={t.link.href as never} className="link-underline text-primary">
                    {t.link.label}
                  </Link>
                </p>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
