"use client";

import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { Languages } from "lucide-react";

export function LanguageSwitch() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const params = useParams();
  const target = locale === "de" ? "en" : "de";
  return (
    <Link
      // pathname is the internal (German) route key; params cover dynamic segments.
      href={{ pathname, params } as never}
      locale={target}
      hrefLang={target}
      className="hover:bg-muted inline-flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium"
    >
      <Languages className="size-4" aria-hidden="true" />
      <span>
        <span className="sr-only">{t("language")}: </span>
        {t("switchTo")}
      </span>
    </Link>
  );
}
