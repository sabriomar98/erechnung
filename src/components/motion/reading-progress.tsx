"use client";

import { m, useScroll, useSpring } from "motion/react";
import { spring } from "@/lib/motion";

/** Thin brass bar at the top showing reading progress (transform: scaleX only). */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, spring.snappy);
  return (
    <m.div
      aria-hidden="true"
      className="no-print bg-brass fixed inset-x-0 top-0 z-50 h-0.5 origin-left"
      style={{ scaleX }}
    />
  );
}
