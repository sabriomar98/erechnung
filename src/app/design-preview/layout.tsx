import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import "./preview.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

// Internal design proposals: never indexed.
export const metadata: Metadata = {
  title: "Designvorschlag",
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: LayoutProps<"/design-preview">) {
  return (
    <html lang="de" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
