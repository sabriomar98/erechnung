import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { getToolPage } from "@/content/tools";
import { ToolPageView } from "@/components/content/tool-page";

type Props = { params: Promise<{ locale: string }> };
const ROUTE = "/xrechnung-in-pdf-umwandeln" as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = getToolPage(ROUTE);
  if (!t || (await params).locale !== "de") return {};
  return pageMetadata({
    locale: "de",
    href: ROUTE,
    title: t.title,
    description: t.description,
    kicker: "Kostenloses Werkzeug",
    article: { published: t.published, modified: t.updated },
  });
}

export default async function Page({ params }: Props) {
  const t = getToolPage(ROUTE);
  if (!t || (await params).locale !== "de") notFound();
  return <ToolPageView tool={t} locale="de" />;
}
