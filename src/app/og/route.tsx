import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/config/site";

// One Open Graph image per page: /og?title=…&kicker=… (Direction B colours).
// Long titles are clamped; the response is cached by the CDN.
export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("title") ?? SITE_NAME).slice(0, 110);
  const kicker = (searchParams.get("kicker") ?? "").slice(0, 40);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#f7f3ea",
        color: "#1b2a44",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, fontWeight: 700 }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            background: "#1d3a66",
            display: "flex",
          }}
        />
        {SITE_NAME}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        {kicker && (
          <div style={{ display: "flex", fontSize: 28, color: "#9a6b1f", letterSpacing: 2 }}>
            {kicker.toUpperCase()}
          </div>
        )}
        <div
          style={{
            display: "flex",
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.08,
            maxWidth: 1050,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 26, color: "#4a5568" }}>
        erechnungslupe.de · Ihre Datei verlässt Ihren Browser nicht.
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" },
    },
  );
}
