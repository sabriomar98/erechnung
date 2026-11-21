import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { ShieldCheck } from "lucide-react";
import { Accordion } from "@/components/ds/accordion";
import { Container, Eyebrow, SectionHeader } from "@/components/ds/primitives";
import { RelatedTopics } from "@/components/site/related-topics";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { Viewer } from "@/components/viewer/viewer";
import { SITE_NAME } from "@/config/site";

type Props = PageProps<"/[locale]/e-rechnung-viewer">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "viewer" });
  return pageMetadata({
    locale,
    href: "/e-rechnung-viewer",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

const FAQ = ["1", "2", "3", "4"] as const;

export default async function ViewerPage({ params }: Props) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "viewer" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const messages = await getMessages({ locale });
  const url = absoluteUrl(locale, "/e-rechnung-viewer");

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: `${SITE_NAME} – ${t("title")}`,
            url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any (web browser)",
            inLanguage: locale,
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
            description: t("metaDescription"),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: t("breadcrumbHome"),
                item: absoluteUrl(locale, "/"),
              },
              { "@type": "ListItem", position: 2, name: t("title"), item: url },
            ],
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
      <div className="no-print">
        <Eyebrow>{t("eyebrow")}</Eyebrow>
        <h1 className="text-h1 mt-3 font-semibold">{t("title")}</h1>
        <p className="text-lead text-muted-foreground mt-4 max-w-2xl">{t("intro")}</p>
        <p className="bg-success-soft text-success mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
          <ShieldCheck className="size-4" strokeWidth={1.6} aria-hidden="true" /> {tc("privacy")}
        </p>
      </div>

      <div className="mt-10">
        {/* The viewer needs its own messages on the client; everything else stays server-side. */}
        <NextIntlClientProvider messages={{ common: messages.common, viewer: messages.viewer }}>
          <Viewer />
        </NextIntlClientProvider>
      </div>

      <section
        className="no-print mt-24 grid gap-10 lg:grid-cols-[1fr_1.4fr]"
        aria-labelledby="faq-h"
      >
        <SectionHeader title={<span id="faq-h">{t("faqTitle")}</span>} />
        <Accordion items={FAQ.map((n) => ({ q: t(`faq.q${n}`), a: t(`faq.a${n}`) }))} />
      </section>
      {locale === "de" && (
        <RelatedTopics
          items={[
            {
              href: "/xrechnung-oeffnen",
              title: "XRechnung öffnen",
              description: "Schritt für Schritt – auch Mac und Outlook.",
            },
            {
              href: "/zugferd-oeffnen",
              title: "ZUGFeRD öffnen",
              description: "Eingebettetes XML aus dem PDF lesen.",
            },
            {
              href: "/xrechnung-in-pdf-umwandeln",
              title: "XRechnung in PDF umwandeln",
              description: "Lesbare PDF-Kopie speichern.",
            },
            {
              href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-pflicht-2027" } },
              title: "E-Rechnung Pflicht 2027",
              description: "Wer muss ab wann E-Rechnungen ausstellen?",
            },
            {
              href: "/fehlercodes",
              title: "XRechnung Fehlercodes",
              description: "BR-DE-15 & Co. erklärt.",
            },
          ]}
        />
      )}
    </Container>
  );
}
