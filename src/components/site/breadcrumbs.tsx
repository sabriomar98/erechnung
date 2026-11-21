import { ChevronRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl, type PageHref } from "@/lib/seo";
import { JsonLd } from "./json-ld";

export type Crumb = { label: string; href: PageHref };

/** Visible breadcrumb trail + matching BreadcrumbList JSON-LD. Home is prepended. */
export async function Breadcrumbs({ locale, items }: { locale: Locale; items: Crumb[] }) {
  const t = await getTranslations({ locale, namespace: "common" });
  const all: Crumb[] = [{ label: t("home"), href: "/" }, ...items];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: absoluteUrl(locale, c.href),
          })),
        }}
      />
      <nav aria-label={t("breadcrumb")} className="no-print text-muted-foreground text-sm">
        <ol className="flex flex-wrap items-center gap-1">
          {all.map((c, i) => (
            <li key={i} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 opacity-60" aria-hidden="true" />}
              {i < all.length - 1 ? (
                <Link href={c.href as never} className="link-underline hover:text-foreground">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="text-foreground">
                  {c.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
