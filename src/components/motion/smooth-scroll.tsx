"use client";

import { useEffect } from "react";

/**
 * Lenis smooth scrolling for mouse/trackpad users only. Not loaded with reduced motion or on
 * touch devices (native scrolling is better there). Loaded after idle so it never delays input.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let lenis: { destroy: () => void } | undefined;
    let cancelled = false;
    const start = () =>
      import("lenis").then(({ default: Lenis }) => {
        if (!cancelled) lenis = new Lenis({ autoRaf: true, lerp: 0.12, anchors: true });
      });
    const idle =
      "requestIdleCallback" in window ? requestIdleCallback(start) : setTimeout(start, 200);
    return () => {
      cancelled = true;
      if ("cancelIdleCallback" in window) cancelIdleCallback(idle as number);
      lenis?.destroy();
    };
  }, []);
  return null;
}
