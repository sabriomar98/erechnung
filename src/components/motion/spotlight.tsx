"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";

/**
 * Cursor-following light. Writes --spot-x/--spot-y on the element; the visual is pure CSS
 * (`.spotlight::before`), so no React re-render per pointer move. Mouse/pen only.
 */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className={`spotlight ${className ?? ""}`}>
      {children}
    </div>
  );
}
