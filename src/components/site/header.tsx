"use client";

import { ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "cn";
import { Link } from "@/i18n/navigation";
import { isGermanOnly } from "@/i18n/routing";
import { ScrollHeader } from "@/components/motion/scroll-header";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import { buttonVariants } from "@/components/ui/button";
import { LanguageSwitch } from "./language-switch";
import { LogoMark } from "./logo";
import { MobileMenu } from "./mobile-menu";

const NAV = [
  { href: "/e-rechnung-viewer", key: "viewer" },
  { href: "/ratgeber", key: "guides" },
  { href: "/fehlercodes", key: "errors" },
  { href: "/glossar", key: "glossary" },
] as const;

export function SiteHeader() {
  const t = useTranslations("common");
  const locale = useLocale();
  // German-only content has no English page: do not link to it from the English site.
  const nav = NAV.filter((n) => locale === "de" || !isGermanOnly(n.href));
  return (
    <ScrollHeader className="no-print">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <LogoMark className="text-primary size-8" />
          <span>{t("siteName")}</span>
        </Link>
        <nav aria-label={t("nav.main")} className="hidden items-center gap-7 text-sm md:flex">
          {nav.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              className="link-underline text-muted-foreground hover:text-foreground transition-colors"
            >
              {t(`nav.${n.key}`)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LanguageSwitch />
          </div>
          <ThemeSwitch />
          <Link
            href="/e-rechnung-viewer"
            className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}
          >
            {t("nav.cta")} <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
          <MobileMenu>
            {(close) => [
              ...nav.map((n) => (
                <Link key={n.key} href={n.href} onClick={close} className="block py-2">
                  {t(`nav.${n.key}`)}
                </Link>
              )),
              <div key="lang" className="pt-6 text-base font-normal">
                <LanguageSwitch />
              </div>,
            ]}
          </MobileMenu>
        </div>
      </div>
    </ScrollHeader>
  );
}
