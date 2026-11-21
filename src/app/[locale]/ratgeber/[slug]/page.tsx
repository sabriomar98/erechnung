import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { GUIDES, getGuide } from "@/content/guides";
import { GuidePage } from "@/components/content/guide-page";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return GUIDES.map((g) => ({ locale: "de", slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const g = getGuide(slug);
  if (!g || locale !== "de") return {};
  return pageMetadata({
    locale: "de",
    href: { pathname: "/ratgeber/[slug]", params: { slug } },
    title: g.title,
    description: g.description,
    kicker: "Ratgeber",
    article: { published: g.published, modified: g.updated },
  });
}

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const g = getGuide(slug);
  // German-only content: the English URL does not exist.
  if (!g || locale !== "de") notFound();
  return <GuidePage guide={g} locale={locale as Locale} />;
}
