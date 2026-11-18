import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { SITE_NAME } from "@/config/site";

export const alt = SITE_NAME;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "common" });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#1d3a66",
        color: "white",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, fontWeight: 700 }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 14,
            background: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#1d3a66",
            fontSize: 40,
          }}
        >
          €
        </div>
        {SITE_NAME}
      </div>
      <div
        style={{ display: "flex", fontSize: 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}
      >
        {t("tagline")}
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#9fe3bf" }}>{t("privacy")}</div>
    </div>,
    size,
  );
}
