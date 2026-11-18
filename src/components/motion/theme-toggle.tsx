"use client";

import { AnimatePresence, m } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { spring } from "@/lib/motion";

export function ThemeToggle({
  theme,
  onToggle,
  label,
}: {
  theme: "light" | "dark";
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label}
      aria-pressed={theme === "dark"}
      className="btn-press hairline relative inline-flex size-9 items-center justify-center overflow-hidden rounded-full"
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={theme}
          initial={{ y: -14, opacity: 0, rotate: -60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 14, opacity: 0, rotate: 60 }}
          transition={spring.snappy}
          className="inline-flex"
        >
          {theme === "dark" ? (
            <Moon className="size-4" strokeWidth={1.6} />
          ) : (
            <Sun className="size-4" strokeWidth={1.6} />
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}
