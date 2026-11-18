import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PreviewHome } from "@/components/preview/preview-home";

// Direction B typography: Inter with optical sizing (display cuts at large sizes) + JetBrains Mono.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--font-geist-sans" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export function generateStaticParams() {
  return [{ variant: "a" }, { variant: "b" }];
}

export default async function DesignPreview({ params }: PageProps<"/design-preview/[variant]">) {
  const { variant } = await params;
  if (variant !== "a" && variant !== "b") notFound();
  return (
    <PreviewHome
      variant={variant}
      fontClassName={variant === "b" ? `${inter.variable} ${jetbrains.variable}` : undefined}
    />
  );
}
