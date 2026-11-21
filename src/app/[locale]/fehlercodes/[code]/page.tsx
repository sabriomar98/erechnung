import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { ERROR_PAGES, getErrorPage } from "@/content/error-codes/pages";
import { ErrorCodePageView } from "@/components/content/error-code-page";

type Props = { params: Promise<{ locale: string; code: string }> };

export function generateStaticParams() {
  return ERROR_PAGES.map((p) => ({ locale: "de", code: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, code } = await params;
  const p = getErrorPage(code);
  if (!p || locale !== "de") return {};
  const id = p.codes[0];
  return pageMetadata({
    locale: "de",
    href: { pathname: "/fehlercodes/[code]", params: { code } },
    title: p.metaTitle ?? `${id}: ${p.title}`,
    description: `${id} in der XRechnung: ${p.summary}`,
    kicker: `Fehlercode ${id}`,
    article: { published: p.updated, modified: p.updated },
  });
}

export default async function Page({ params }: Props) {
  const { locale, code } = await params;
  const p = getErrorPage(code);
  if (!p || locale !== "de") notFound();
  return <ErrorCodePageView page={p} locale={locale as Locale} />;
}
