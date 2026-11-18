"use client";

import { useTranslations } from "next-intl";
import { ThemeToggle } from "@/components/motion/theme-toggle";
import { useTheme } from "./theme-provider";

export function ThemeSwitch() {
  const { theme, toggle } = useTheme();
  const t = useTranslations("common");
  return (
    <ThemeToggle
      theme={theme}
      onToggle={toggle}
      label={theme === "dark" ? t("theme.toLight") : t("theme.toDark")}
    />
  );
}
