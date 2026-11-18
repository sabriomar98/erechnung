import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ds/primitives";
import { NotFoundArt } from "@/components/site/not-found-art";

export default async function NotFound() {
  const t = await getTranslations("common.notFound");
  return (
    <section className="relative overflow-hidden">
      <div className="bg-dots pointer-events-none absolute inset-0" />
      <Container className="relative grid items-center gap-14 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="text-brass font-mono text-sm">404</p>
          <h1 className="text-h1 mt-3 font-semibold text-balance">{t("title")}</h1>
          <p className="text-lead text-muted-foreground mt-4 max-w-md">{t("text")}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className={buttonVariants({ size: "lg" })}>
              {t("back")}
            </Link>
            <Link
              href="/e-rechnung-viewer"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              {t("viewer")} <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <NotFoundArt stamp={t("stamp")} invoice={t("invoice")} amount={t("amount")} />
      </Container>
    </section>
  );
}
