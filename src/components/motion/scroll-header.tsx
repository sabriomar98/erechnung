"use client";

import { m, useMotionValueEvent, useScroll } from "motion/react";
import { useState, type ReactNode } from "react";
import { duration, ease } from "@/lib/motion";

/**
 * Transparent at the top; frosted glass + shadow once scrolled; hides while scrolling down,
 * returns when scrolling up. Only transform/opacity are animated.
 */
export function ScrollHeader({ children, className }: { children: ReactNode; className?: string }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    setHidden(y > 160 && y > prev);
  });

  return (
    <m.header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "glass border-b shadow-[0_8px_24px_-12px_oklch(0_0_0/0.18)]"
          : "border-b border-transparent"
      } ${className ?? ""}`}
      style={{ borderColor: scrolled ? "var(--line)" : undefined }}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: duration.base, ease: ease.outExpo }}
    >
      {children}
    </m.header>
  );
}
