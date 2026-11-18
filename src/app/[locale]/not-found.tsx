import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("common.notFound");
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-3xl font-bold">{t("title")}</h1>
      <p className="text-muted-foreground mt-3">{t("text")}</p>
      <Link href="/" className="text-primary mt-6 inline-block font-medium underline">
        {t("back")}
      </Link>
    </div>
  );
}
