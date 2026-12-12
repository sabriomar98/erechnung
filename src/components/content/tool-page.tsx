import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ShieldCheck } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/config/site";
import type { ToolPage as Tool } from "@/content/tools";
import { Accordion } from "@/components/ds/accordion";
import { Container, Eyebrow } from "@/components/ds/primitives";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { RelatedTopics } from "@/components/site/related-topics";
import { Viewer } from "@/components/viewer/viewer";
import { Validator } from "@/components/validator/validator";
import { ERROR_PAGES } from "@/content/error-codes/pages";
import { formatDate } from "@/lib/einvoice/format";
import { Prose } from "./prose";

/** Tool landing page: the working viewer first, 800+ words of useful content below. */
export async function ToolPageView({ tool: t, locale }: { tool: Tool; locale: Locale }) {
  const messages = await getMessages({ locale });
  const url = absoluteUrl(locale, t.route);
  // Rule id (upper case) -> slug of our explanation page; lets the validator link each finding.
  const explained = Object.fromEntries(
    ERROR_PAGES.flatMap((p) => p.codes.map((c) => [c.toUpperCase(), p.slug] as const)),
  );
  return (
    <Container className="py-10 sm:py-14">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: `${SITE_NAME} – ${t.h1}`,
            url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any (web browser)",
            inLanguage: "de",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            description: t.description,
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: t.h1,
            description: t.description,
            inLanguage: "de",
            datePublished: t.published,
            dateModified: t.updated,
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
            publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <Breadcrumbs locale={locale} items={[{ label: t.h1.split(":")[0], href: t.route }]} />
      <div className="no-print mt-8">
        <Eyebrow>Kostenloses Werkzeug</Eyebrow>
        <h1 className="text-h1 mt-3 max-w-4xl font-semibold text-balance">{t.h1}</h1>
        <div className="text-lead text-muted-foreground mt-4 max-w-3xl">{t.lead}</div>
        <p className="bg-success-soft text-success mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
          <ShieldCheck className="size-4" strokeWidth={1.6} aria-hidden="true" /> Ihre Datei
          verlässt Ihren Browser nicht.
        </p>
      </div>
      <div className="mt-8">
        {t.route === "/xrechnung-validator" ? (
          <Validator explained={explained} />
        ) : (
          <NextIntlClientProvider messages={{ common: messages.common, viewer: messages.viewer }}>
            <Viewer />
          </NextIntlClientProvider>
        )}
      </div>

      <div className="no-print mt-20 grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <p className="text-muted-foreground text-sm">Stand: {formatDate(t.updated, "de")}</p>
          <Prose>
            {t.sections.map((s) => (
              <section key={s.id} aria-labelledby={s.id}>
                <h2 id={s.id}>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </Prose>
          <section className="mt-14" aria-labelledby="faq-h">
            <h2 id="faq-h" className="text-h2 font-semibold">
              Häufige Fragen
            </h2>
            <div className="mt-6">
              <Accordion items={t.faq.map((f) => ({ q: f.q, a: f.a }))} />
            </div>
          </section>
          <section className="mt-10 text-sm" aria-labelledby="src-h">
            <h2 id="src-h" className="font-semibold">
              Quellen
            </h2>
            <ul className="mt-3 space-y-1.5">
              {t.sources.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener"
                    className="link-underline text-primary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground mt-4">Keine Steuerberatung. Angaben ohne Gewähr.</p>
          </section>
          <RelatedTopics items={t.related} />
        </div>
        <aside className="hidden lg:block">
          <nav aria-label="Inhalt" className="sticky top-24 text-sm">
            <p className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">Inhalt</p>
            <ol className="border-line mt-3 space-y-2 border-l">
              {t.sections.map((s) => (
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
  );
}
