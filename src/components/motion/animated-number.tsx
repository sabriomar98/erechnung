"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { duration, ease } from "@/lib/motion";

/**
 * Counts up to `value` once when visible. Writes text directly (no re-renders).
 * The final formatted value is server/first-rendered: correct for no-JS, crawlers, readers.
 */
export function AnimatedNumber({
  value,
  className,
  format = (n) => String(Math.round(n)),
}: {
  value: number;
  className?: string;
  format?: (n: number) => string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const formatRef = useRef(format);
  useEffect(() => {
    formatRef.current = format;
  });

  useEffect(() => {
    const node = ref.current;
    if (!inView || !node || reduce) return;
    const controls = animate(0, value, {
      duration: duration.story * 1.5,
      ease: ease.outExpo,
      onUpdate: (v) => (node.textContent = formatRef.current(v)),
      onComplete: () => (node.textContent = formatRef.current(value)),
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      {format(value)}
    </span>
  );
}
