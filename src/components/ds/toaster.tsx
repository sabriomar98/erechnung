"use client";

import { Toaster as Sonner } from "sonner";
import { useTheme } from "@/components/theme/theme-provider";

/** Sonner toasts skinned with design tokens. Use `toast()` from "sonner". */
export function Toaster() {
  const { theme } = useTheme();
  return (
    <Sonner
      theme={theme}
      position="bottom-center"
      toastOptions={{
        classNames: {
          toast:
            "!rounded-xl !border !border-line !bg-card !text-foreground !shadow-[var(--shadow-lift)] !font-sans",
          description: "!text-muted-foreground",
        },
      }}
    />
  );
}
