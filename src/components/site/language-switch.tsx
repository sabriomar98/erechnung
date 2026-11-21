"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Languages } from "lucide-react";
import NextLink from "next/link";
import { getPathname, usePathname } from "@/i18n/navigation";
import { isGermanOnly } from "@/i18n/routing";

export function LanguageSwitch() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const target = locale === "de" ? "en" : "de";
  // pathname is the internal route key; params cover dynamic segments. German-only pages have
  // no English twin: send English readers to the English home page instead.
  // The final URL is computed here: next-intl's <Link locale=…> would emit "/de/…" for the
  // default locale, which only redirects (308) to the unprefixed canonical URL.
  const href = getPathname({
    locale: target,
    href: (isGermanOnly(pathname) ? "/" : { pathname, params }) as never,
  });
  return (
    <NextLink
      href={href}
      hrefLang={target}
      className="press hover:bg-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium"
    >
      <Languages className="size-4" strokeWidth={1.6} aria-hidden="true" />
      <span>
        <span className="sr-only">{t("language")}: </span>
        {t("switchTo")}
      </span>
    </NextLink>
  );
}
