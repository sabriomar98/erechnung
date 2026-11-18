import type { ReactNode } from "react";

/** CSS-only infinite marquee (pauses on hover, static under reduced motion). */
export function Marquee({ items, className }: { items: ReactNode[]; className?: string }) {
  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="marquee-track flex shrink-0 items-center gap-10 pr-10"
    >
      {items.map((it, i) => (
        <li key={i} className="shrink-0">
          {it}
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee flex overflow-hidden ${className ?? ""}`}>
      {row(false)}
      {row(true)}
    </div>
  );
}
