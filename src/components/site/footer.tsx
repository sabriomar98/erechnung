import { getLocale, getTranslations } from "next-intl/server";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { BMF_EINVOICE_URL } from "@/config/site";
import { LogoMark } from "./logo";

export async function SiteFooter() {
  const t = await getTranslations("common");
  const german = (await getLocale()) === "de";
  const legal = [
    ["/impressum", "imprint"],
    ["/datenschutz", "privacy"],
    ["/nutzungsbedingungen", "terms"],
    ["/lizenzen", "licenses"],
  ] as const;
  return (
    <footer className="no-print border-line relative mt-24 border-t">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <LogoMark className="text-primary size-8" />
            {t("siteName")}
          </Link>
          <p className="text-muted-foreground mt-4 leading-relaxed">{t("tagline")}</p>
          <p className="bg-success-soft text-success mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium">
            <ShieldCheck className="size-4" strokeWidth={1.6} aria-hidden="true" />
            {t("privacy")}
          </p>
        </div>
        <div>
          <p className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">
            {t("footer.tools")}
          </p>
          <ul className="mt-4 space-y-2.5">
            {(
              [
                ["/e-rechnung-viewer", t("nav.viewer")],
                ...(german
                  ? ([
                      ["/xrechnung-oeffnen", "XRechnung öffnen"],
                      ["/zugferd-oeffnen", "ZUGFeRD öffnen"],
                      ["/xrechnung-in-pdf-umwandeln", "XRechnung in PDF"],
                      ["/xrechnung-validator", "XRechnung prüfen"],
                    ] as const)
                  : []),
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="link-underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          {/* German-only content: no English pages exist, so do not link to them from /en. */}
          {german && (
            <>
              <p className="text-brass mt-8 text-xs font-semibold tracking-[0.12em] uppercase">
                Wissen
              </p>
              <ul className="mt-4 space-y-2.5">
                {(
                  [
                    ["/ratgeber", t("nav.guides")],
                    ["/fehlercodes", t("nav.errors")],
                    ["/glossar", t("nav.glossary")],
                    ["/ueber-uns", t("nav.about")],
                  ] as const
                ).map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="link-underline">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
        <div>
          <p className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">
            {t("footer.legal")}
          </p>
          <ul className="mt-4 space-y-2.5">
            {legal.map(([href, key]) => (
              <li key={href}>
                <Link href={href} className="link-underline">
                  {t(`footer.${key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-line border-t">
        <div className="text-muted-foreground mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            <strong className="text-foreground font-semibold">{t("disclaimer")}</strong>{" "}
            {t("footer.operator")}
          </p>
          <a
            href={BMF_EINVOICE_URL}
            target="_blank"
            rel="noopener"
            className="link-underline inline-flex items-center gap-1"
          >
            {t("officialSources")} <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
