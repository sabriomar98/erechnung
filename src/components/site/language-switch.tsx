"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Languages } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { isGermanOnly } from "@/i18n/routing";

export function LanguageSwitch() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const target = locale === "de" ? "en" : "de";
  return (
    <Link
      // pathname is the internal route key; params cover dynamic segments. German-only pages
      // have no English twin: send English readers to the English home page instead.
      href={(isGermanOnly(pathname) ? "/" : { pathname, params }) as never}
      locale={target}
      hrefLang={target}
      className="press hover:bg-accent inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium"
    >
      <Languages className="size-4" strokeWidth={1.6} aria-hidden="true" />
      <span>
        <span className="sr-only">{t("language")}: </span>
        {t("switchTo")}
      </span>
    </Link>
  );
}
