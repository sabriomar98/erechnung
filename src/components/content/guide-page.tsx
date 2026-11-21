import { ArrowRight, CalendarCheck, ExternalLink } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/einvoice/format";
import { SITE_NAME, SITE_URL } from "@/config/site";
import type { Guide } from "@/content/guides/types";
import { Accordion } from "@/components/ds/accordion";
import { Container, Eyebrow } from "@/components/ds/primitives";
import { buttonVariants } from "@/components/ui/button";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { RelatedTopics } from "@/components/site/related-topics";
import { KeyTakeaways, Prose } from "./prose";

export function GuidePage({ guide: g, locale }: { guide: Guide; locale: Locale }) {
  const url = absoluteUrl(locale, { pathname: "/ratgeber/[slug]", params: { slug: g.slug } });
  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: g.h1,
            description: g.description,
            inLanguage: "de",
            datePublished: g.published,
            dateModified: g.updated,
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            citation: g.sources.map((s) => s.url),
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: g.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <Container className="py-10 sm:py-14">
        <Breadcrumbs
          locale={locale}
          items={[
            { label: "Ratgeber", href: "/ratgeber" },
            { label: g.h1, href: { pathname: "/ratgeber/[slug]", params: { slug: g.slug } } },
          ]}
        />
        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            <Eyebrow>Ratgeber</Eyebrow>
            <h1 className="text-h1 mt-3 max-w-3xl font-semibold text-balance">{g.h1}</h1>
            <p className="text-muted-foreground mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CalendarCheck className="text-brass size-4" aria-hidden="true" />
                Stand: {formatDate(g.updated, "de")}
              </span>
              <span>Erstveröffentlichung: {formatDate(g.published, "de")}</span>
            </p>
            <div className="text-lead text-foreground mt-6 max-w-[68ch]">{g.lead}</div>
            <KeyTakeaways items={g.takeaways} />

            {/* Inline TOC for phones/tablets (desktop uses the sticky aside). */}
            <nav aria-label="Inhalt" className="border-line mt-8 rounded-xl border p-5 lg:hidden">
              <p className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">Inhalt</p>
              <ol className="[&>li]:marker:text-brass mt-3 space-y-1.5 pl-5 text-sm [&>li]:list-decimal">
                {g.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="link-underline">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <Prose>
              {g.sections.map((s) => (
                <section key={s.id} aria-labelledby={s.id}>
                  <h2 id={s.id}>{s.title}</h2>
                  {s.body}
                </section>
              ))}
            </Prose>

            <section className="paper mt-14 rounded-2xl p-7" aria-labelledby="cta-h">
              <h2 id="cta-h" className="text-h3 font-semibold">
                {g.cta.title}
              </h2>
              <p className="text-muted-foreground mt-2 max-w-xl">{g.cta.text}</p>
              <Link
                href={g.cta.href as never}
                className={buttonVariants({ size: "lg", className: "mt-5" })}
              >
                {g.cta.label} <ArrowRight aria-hidden="true" />
              </Link>
            </section>

            <section className="mt-14" aria-labelledby="faq-h">
              <h2 id="faq-h" className="text-h2 font-semibold">
                Häufige Fragen
              </h2>
              <div className="mt-6">
                <Accordion items={g.faq.map((f) => ({ q: f.q, a: f.a }))} />
              </div>
            </section>

            <section className="mt-12 text-sm" aria-labelledby="sources-h">
              <h2 id="sources-h" className="font-semibold">
                Quellen
              </h2>
              <ul className="mt-3 space-y-1.5">
                {g.sources.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener"
                      className="link-underline text-primary inline-flex items-center gap-1"
                    >
                      {s.label} <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-muted-foreground mt-4">
                Keine Steuerberatung. Angaben ohne Gewähr. Maßgeblich sind die genannten amtlichen
                Quellen.
              </p>
            </section>

            <RelatedTopics items={g.related} />
          </article>

          <aside className="no-print hidden lg:block">
            <nav aria-label="Inhalt" className="sticky top-24 text-sm">
              <p className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">Inhalt</p>
              <ol className="border-line mt-3 space-y-2 border-l">
                {g.sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-muted-foreground hover:border-brass hover:text-foreground -ml-px block border-l border-transparent pl-4"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>
        </div>
      </Container>
    </>
  );
}
