import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { LogoMark } from "./logo";
import { LanguageSwitch } from "./language-switch";

export async function SiteHeader() {
  const t = await getTranslations("common");
  return (
    <header className="no-print bg-card border-b">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="text-primary flex items-center gap-2 font-semibold">
          <LogoMark className="text-primary size-7" />
          <span>{t("siteName")}</span>
        </Link>
        <nav aria-label={t("nav.menu")} className="flex items-center gap-1 sm:gap-3">
          <Link
            href="/e-rechnung-viewer"
            className="hover:bg-muted rounded-md px-2 py-1.5 text-sm font-medium"
          >
            {t("nav.viewer")}
          </Link>
          <LanguageSwitch />
        </nav>
      </div>
    </header>
  );
}
