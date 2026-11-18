import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BMF_EINVOICE_URL } from "@/config/site";

export async function SiteFooter() {
  const t = await getTranslations("common");
  return (
    <footer className="no-print bg-card mt-16 border-t text-sm">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="space-y-2">
          <p className="font-semibold">{t("siteName")}</p>
          <p className="text-muted-foreground">{t("tagline")}</p>
          <p className="text-muted-foreground">{t("footer.operator")}</p>
        </div>
        <div>
          <p className="mb-2 font-semibold">{t("footer.tools")}</p>
          <ul className="space-y-1.5">
            <li>
              <Link href="/e-rechnung-viewer" className="hover:underline">
                {t("nav.viewer")}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-2 font-semibold">{t("footer.legal")}</p>
          <ul className="space-y-1.5">
            <li>
              <Link href="/impressum" className="hover:underline">
                {t("footer.imprint")}
              </Link>
            </li>
            <li>
              <Link href="/datenschutz" className="hover:underline">
                {t("footer.privacy")}
              </Link>
            </li>
            <li>
              <Link href="/nutzungsbedingungen" className="hover:underline">
                {t("footer.terms")}
              </Link>
            </li>
            <li>
              <Link href="/lizenzen" className="hover:underline">
                {t("footer.licenses")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <p className="text-muted-foreground mx-auto max-w-6xl px-4 py-4">
          <strong className="text-foreground font-medium">{t("disclaimer")}</strong>{" "}
          <a href={BMF_EINVOICE_URL} className="underline" rel="noopener" target="_blank">
            {t("officialSources")}
          </a>
        </p>
      </div>
    </footer>
  );
}
