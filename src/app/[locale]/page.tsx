import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Eye, Gift, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/site/json-ld";
import { SITE_NAME, SITE_URL, BMF_EINVOICE_URL } from "@/config/site";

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

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "home" });
  const tc = await getTranslations({ locale, namespace: "common" });

  const features = [
    { icon: ShieldCheck, title: t("features.privateTitle"), text: t("features.privateText") },
    { icon: Eye, title: t("features.clearTitle"), text: t("features.clearText") },
    { icon: Gift, title: t("features.freeTitle"), text: t("features.freeText") },
  ];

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
        ]}
      />
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <h1 className="max-w-3xl text-3xl leading-tight font-bold tracking-tight text-balance sm:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="text-primary-foreground/85 mt-5 max-w-2xl text-lg">{t("heroText")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/e-rechnung-viewer"
              className="text-primary inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 font-semibold hover:bg-white/90"
            >
              {t("heroCta")} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <p className="text-primary-foreground/85 flex items-center gap-2 text-sm">
              <ShieldCheck className="size-4" aria-hidden="true" /> {tc("privacy")}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-bold">{t("featuresTitle")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="bg-card rounded-xl border p-5">
              <Icon className="text-success size-6" aria-hidden="true" />
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="text-muted-foreground mt-1">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 pb-6 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold">{t("timelineTitle")}</h2>
          <ol className="border-primary/30 mt-5 space-y-4 border-l-2 pl-5">
            {(["y2025", "y2027", "y2028"] as const).map((k) => (
              <li key={k}>{t(`timeline.${k}`)}</li>
            ))}
          </ol>
          <p className="text-muted-foreground mt-4 text-sm">{t("timeline.exceptions")}</p>
          <p className="mt-2 text-sm">
            <a href={BMF_EINVOICE_URL} target="_blank" rel="noopener" className="underline">
              {tc("officialSources")}
            </a>
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold">{t("formatsTitle")}</h2>
          <p className="mt-5">{t("formatsText")}</p>
        </div>
      </section>
    </>
  );
}
