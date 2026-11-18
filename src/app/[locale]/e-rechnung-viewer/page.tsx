import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { ShieldCheck } from "lucide-react";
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
    <div className="mx-auto max-w-5xl px-4 py-10">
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
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("title")}</h1>
        <p className="text-muted-foreground mt-3 max-w-3xl text-lg">{t("intro")}</p>
        <p className="bg-success/10 text-success mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
          <ShieldCheck className="size-4" aria-hidden="true" /> {tc("privacy")}
        </p>
      </div>

      <div className="mt-8">
        {/* The viewer needs its own messages on the client; everything else stays server-side. */}
        <NextIntlClientProvider messages={{ common: messages.common, viewer: messages.viewer }}>
          <Viewer />
        </NextIntlClientProvider>
      </div>

      <section className="no-print mt-14" aria-labelledby="faq-h">
        <h2 id="faq-h" className="text-2xl font-bold">
          {t("faqTitle")}
        </h2>
        <div className="bg-card mt-4 divide-y rounded-xl border">
          {FAQ.map((n) => (
            <details key={n} className="group p-4">
              <summary className="cursor-pointer font-medium">{t(`faq.q${n}`)}</summary>
              <p className="text-muted-foreground mt-2">{t(`faq.a${n}`)}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
