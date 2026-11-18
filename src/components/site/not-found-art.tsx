"use client";

import { m } from "motion/react";
import { duration, ease, spring } from "@/lib/motion";

/** 404 illustration: an empty invoice sheet lands, then a "not found" stamp drops on it. */
export function NotFoundArt({
  stamp,
  invoice,
  amount,
}: {
  stamp: string;
  invoice: string;
  amount: string;
}) {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[300px]" aria-hidden="true">
      <m.div
        className="absolute inset-0 rounded-xl p-7"
        style={{
          background: "var(--ha-paper)",
          color: "var(--ha-ink)",
          boxShadow: "var(--shadow-lift)",
          border: "1px solid var(--border)",
        }}
        initial={{ opacity: 0, y: 30, rotate: -6 }}
        animate={{ opacity: 1, y: 0, rotate: -2.5 }}
        transition={{ duration: duration.story, ease: ease.outExpo }}
      >
        <p className="text-lg font-semibold tracking-tight">{invoice}</p>
        <p className="mt-1 font-mono text-4xl font-semibold tracking-tight">404</p>
        <div className="mt-6 space-y-2.5">
          {[88, 64, 76, 52, 70].map((w) => (
            <div
              key={w}
              className="h-2 rounded-full"
              style={{ width: `${w}%`, background: "var(--ha-muted)" }}
            />
          ))}
        </div>
        <div
          className="absolute inset-x-7 bottom-7 flex justify-between border-t pt-3 text-sm"
          style={{ borderColor: "var(--ha-muted)" }}
        >
          <span className="opacity-70">{amount}</span>
          <span className="font-mono font-semibold">0,00 €</span>
        </div>
      </m.div>
      <m.div
        className="absolute top-[42%] -right-4 rounded-lg border-2 px-4 py-1.5 text-lg font-bold tracking-tight uppercase"
        style={{
          color: "var(--destructive)",
          borderColor: "var(--destructive)",
          background: "var(--card)",
        }}
        initial={{ opacity: 0, scale: 1.9, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -12 }}
        transition={{ ...spring.bouncy, delay: 0.7 }}
      >
        {stamp}
      </m.div>
    </div>
  );
}
