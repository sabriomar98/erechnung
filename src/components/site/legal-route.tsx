import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale, StaticPathname } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { LegalPage } from "./legal-page";
import type { ReactNode } from "react";

type Doc = Record<Locale, { title: string; description: string; body: ReactNode }>;
type Props = { params: Promise<{ locale: string }> };

/** Builds page + metadata for a static legal document. Legal pages are noindex (no search value). */
export function legalRoute(doc: Doc, href: StaticPathname) {
  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const locale = (await params).locale as Locale;
    return pageMetadata({ locale, href, ...doc[locale], noindex: true });
  }
  async function Page({ params }: Props) {
    const locale = (await params).locale as Locale;
    const t = await getTranslations({ locale, namespace: "legal" });
    const d = doc[locale];
    return (
      <LegalPage eyebrow={t("eyebrow")} title={d.title} stand={t("standDate")}>
        {d.body}
      </LegalPage>
    );
  }
  return { generateMetadata, Page };
}
