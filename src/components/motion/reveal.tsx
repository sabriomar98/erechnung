"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { revealVariants, stagger } from "@/lib/motion";

/** Fades + lifts children in once when scrolled into view; children cascade. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ staggerChildren: stagger.base }}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={className} variants={revealVariants}>
      {children}
    </m.div>
  );
}
