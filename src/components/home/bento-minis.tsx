"use client";

import { m } from "motion/react";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { duration, ease, stagger } from "@/lib/motion";

/** Viewer card demo: an XML tag turns into invoice lines. */
export function ViewerMini() {
  return (
    <div className="mt-8 grid grid-cols-[auto_1fr] items-center gap-5" aria-hidden="true">
      <span className="border-line bg-background text-muted-foreground rounded-md border px-2 py-1 font-mono text-xs">
        {"<Invoice/>"}
      </span>
      <div className="space-y-2.5">
        {[92, 70, 84, 56].map((w, i) => (
          <m.div
            key={w}
            className="bg-line-strong h-2 origin-left rounded-full"
            style={{ width: `${w}%` }}
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2 + i * stagger.loose,
              duration: duration.story,
              ease: ease.outExpo,
            }}
          />
        ))}
      </div>
    </div>
  );
}

/** Validator card demo: conformity ring + parity counter (real spike result, 86/86). */
export function ValidatorMini({ label }: { label: string }) {
  return (
    <div className="mt-7 flex items-center gap-4">
      <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90" aria-hidden="true">
        <circle cx="32" cy="32" r="27" fill="none" stroke="var(--border)" strokeWidth="6" />
        <m.circle
          cx="32"
          cy="32"
          r="27"
          fill="none"
          stroke="var(--success)"
          strokeWidth="6"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: duration.story * 2, ease: ease.outExpo }}
        />
      </svg>
      <p className="text-sm leading-snug">
        <span className="font-mono text-2xl font-semibold">
          <AnimatedNumber value={86} />
          /86
        </span>
        <br />
        <span className="text-muted-foreground">{label}</span>
      </p>
    </div>
  );
}
