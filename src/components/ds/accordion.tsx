"use client";

import { AnimatePresence, LayoutGroup, m } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import { duration, ease, spring } from "@/lib/motion";

/**
 * Accessible accordion (WAI-ARIA disclosure pattern: button[aria-expanded] + region).
 * Siblings move via FLIP layout (transform), content fades/slides in — no height animation.
 */
export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <LayoutGroup>
      <div className="divide-line border-line bg-card divide-y overflow-hidden rounded-xl border">
        {items.map((it, i) => {
          const isOpen = open === i;
          const btn = `${base}-b${i}`;
          const panel = `${base}-p${i}`;
          return (
            <m.div layout="position" key={it.q} transition={spring.gentle}>
              <h3>
                <button
                  id={btn}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="hover:bg-accent/60 flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-medium focus-visible:-outline-offset-2"
                >
                  {it.q}
                  <m.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={spring.snappy}
                    className="text-muted-foreground inline-flex"
                  >
                    <Plus className="size-4" strokeWidth={1.6} aria-hidden="true" />
                  </m.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panel}
                    role="region"
                    aria-labelledby={btn}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, transition: { duration: duration.fast } }}
                    transition={{ duration: duration.base, ease: ease.outExpo }}
                    className="text-muted-foreground px-5 pb-5 leading-relaxed"
                  >
                    {it.a}
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
