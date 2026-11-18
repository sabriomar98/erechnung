"use client";

import { useEffect, useState } from "react";

// 1 January 2027, 00:00 in Germany (CET = UTC+1).
const TARGET = Date.UTC(2026, 11, 31, 23, 0, 0);

function parts(now: number) {
  const ms = Math.max(0, TARGET - now);
  return {
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor(ms / 3_600_000) % 24,
    minutes: Math.floor(ms / 60_000) % 60,
  };
}

/** Rendered after mount (no hydration mismatch); fixed-width cells avoid layout shift. */
export function Countdown({
  labels,
}: {
  labels: { days: string; hours: string; minutes: string };
}) {
  const [p, setP] = useState<ReturnType<typeof parts> | null>(null);
  useEffect(() => {
    const tick = () => setP(parts(Date.now()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  const cells = [
    [p?.days, labels.days],
    [p?.hours, labels.hours],
    [p?.minutes, labels.minutes],
  ] as const;
  return (
    <div className="flex gap-3" role="timer" aria-live="off">
      {cells.map(([v, label]) => (
        <div key={label} className="countdown-cell min-w-[5.5rem] text-center">
          <div className="font-mono text-4xl font-medium tabular-nums sm:text-5xl">
            {v == null ? "––" : String(v).padStart(2, "0")}
          </div>
          <div className="mt-1 text-xs tracking-wide uppercase opacity-70">{label}</div>
        </div>
      ))}
    </div>
  );
}
