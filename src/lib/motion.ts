// Motion tokens. Components import from here — no magic durations, easings or distances.
import type { Transition } from "motion/react";

export const duration = {
  fast: 0.15,
  base: 0.25,
  slow: 0.45,
  story: 0.8,
} as const;

export const ease = {
  outExpo: [0.16, 1, 0.3, 1],
  inOutQuart: [0.76, 0, 0.24, 1],
} as const;

export const spring = {
  snappy: { type: "spring", stiffness: 500, damping: 34, mass: 0.8 },
  gentle: { type: "spring", stiffness: 180, damping: 26 },
  bouncy: { type: "spring", stiffness: 420, damping: 14, mass: 0.9 },
} as const satisfies Record<string, Transition>;

export const distance = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 32,
} as const;

export const stagger = {
  tight: 0.04,
  base: 0.08,
  loose: 0.14,
} as const;

/** Standard "enter from below" used by reveals. */
export const revealVariants = {
  hidden: { opacity: 0, y: distance.md },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease: ease.outExpo } },
} as const;
