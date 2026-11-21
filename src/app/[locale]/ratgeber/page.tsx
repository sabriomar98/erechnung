import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/einvoice/format";
import { GUIDES } from "@/content/guides";
import { Container, SectionHeader } from "@/components/ds/primitives";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).locale !== "de") return {};
  return pageMetadata({
    locale: "de",
    href: "/ratgeber",
    title: "E-Rechnung Ratgeber: Pflicht, Formate, Praxis",
    description:
      "Ratgeber zur E-Rechnung: Pflicht 2027, Kleinunternehmer, Ausnahmen, Empfang, XRechnung vs. ZUGFeRD und Leitweg-ID – verständlich und mit amtlichen Quellen.",
    kicker: "Ratgeber",
  });
}

export default async function RatgeberHub({ params }: Props) {
  if ((await params).locale !== "de") notFound();
  return (
    <Container className="py-12 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "E-Rechnung Ratgeber",
          url: absoluteUrl("de", "/ratgeber"),
          hasPart: GUIDES.map((g) => ({
            "@type": "Article",
            headline: g.h1,
            url: absoluteUrl("de", { pathname: "/ratgeber/[slug]", params: { slug: g.slug } }),
            dateModified: g.updated,
          })),
        }}
      />
      <Breadcrumbs locale="de" items={[{ label: "Ratgeber", href: "/ratgeber" }]} />
      <div className="mt-8">
        <SectionHeader
          as="h1"
          eyebrow="Ratgeber"
          title="E-Rechnung verständlich erklärt"
          lead="Pflichten, Fristen und Formate – kurz, genau und mit Links zu den amtlichen Quellen. Keine Steuerberatung."
        />
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-2">
        {GUIDES.map((g, i) => (
          <li key={g.slug} className={i === 0 ? "md:col-span-2" : undefined}>
            <Link
              href={{ pathname: "/ratgeber/[slug]", params: { slug: g.slug } }}
              className="paper spotlight group hover:bg-accent/60 flex h-full flex-col rounded-xl p-6 transition-colors"
            >
              <span className="text-muted-foreground text-xs">
                Stand: {formatDate(g.updated, "de")}
              </span>
              <span className="text-h3 mt-2 font-semibold">{g.h1}</span>
              <span className="text-muted-foreground mt-2">{g.summary}</span>
              <span className="text-primary mt-4 inline-flex items-center gap-1 text-sm font-medium">
                Weiterlesen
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
  );
}
