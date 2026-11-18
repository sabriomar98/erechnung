"use client";

import { m, useReducedMotion } from "motion/react";
import { distance, duration, ease, stagger } from "@/lib/motion";

/** Word-by-word blur → sharp entrance. Text stays real text (SEO, a11y); words are spans. */
export function BlurInText({
  text,
  as: Tag = "h1",
  className,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2" | "p";
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <Tag className={className}>{text}</Tag>;
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <m.span
          key={`${w}-${i}`}
          className="inline-block will-change-transform"
          initial={{ opacity: 0, y: distance.sm, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: duration.story,
            ease: ease.outExpo,
            delay: delay + i * stagger.base,
          }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </m.span>
      ))}
    </Tag>
  );
}
