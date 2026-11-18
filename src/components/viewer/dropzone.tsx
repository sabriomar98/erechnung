"use client";

import { m, useMotionValue, useSpring } from "motion/react";
import { FileUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useRef, useState, type DragEvent, type PointerEvent } from "react";
import { spring } from "@/lib/motion";

/**
 * Drop zone: marching-ants border while a file hovers, the icon is drawn toward the pointer,
 * and the whole surface is keyboard/screen-reader operable through the native file input.
 * Usable immediately — no entrance animation gates it.
 */
export function Dropzone({
  onFile,
  busy,
}: {
  onFile: (file: File, source: "drop" | "picker") => void;
  busy: boolean;
}) {
  const t = useTranslations("viewer.drop");
  const inputId = useId();
  const box = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  // Icon "magnet": spring toward pointer while dragging, back to rest otherwise.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, spring.gentle);
  const y = useSpring(my, spring.gentle);

  const pull = (clientX: number, clientY: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    mx.set(((clientX - r.left) / r.width - 0.5) * 36);
    my.set(((clientY - r.top) / r.height - 0.5) * 24);
  };
  const release = () => {
    mx.set(0);
    my.set(0);
  };

  const onDragOver = (e: DragEvent) => {
    e.preventDefault();
    if (!dragging) setDragging(true);
    pull(e.clientX, e.clientY);
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    release();
    const f = e.dataTransfer.files?.[0];
    if (f) onFile(f, "drop");
  };

  return (
    <m.div
      layoutId="viewer-surface"
      ref={box}
      onDragOver={onDragOver}
      onDragLeave={() => {
        setDragging(false);
        release();
      }}
      onDrop={onDrop}
      onPointerMove={(e: PointerEvent) =>
        e.pointerType === "mouse" && dragging && pull(e.clientX, e.clientY)
      }
      className={`spotlight relative flex min-h-[320px] flex-col items-center justify-center rounded-2xl px-6 py-14 text-center transition-colors ${
        dragging ? "bg-brass-soft" : "bg-card"
      }`}
      style={{ boxShadow: "var(--shadow-paper)" }}
      transition={spring.gentle}
    >
      {/* Dashed border as SVG so the dash offset can march (cheap, compositor-friendly). */}
      <svg className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx="18"
          fill="none"
          stroke={dragging ? "var(--brass)" : "var(--line-strong)"}
          strokeWidth={dragging ? 2 : 1.5}
          strokeDasharray="8 8"
          className={dragging ? "ants" : undefined}
        />
      </svg>

      <m.div style={{ x, y }} className="relative">
        <span className="bg-primary text-primary-foreground inline-flex size-16 items-center justify-center rounded-full shadow-[var(--shadow-lift)]">
          <FileUp className="size-7" strokeWidth={1.5} aria-hidden="true" />
        </span>
      </m.div>
      <p className="text-h3 mt-6 font-semibold">{t("title")}</p>
      <p className="text-muted-foreground mt-1 text-sm">{t("or")}</p>
      <label
        htmlFor={inputId}
        className="press sheen bg-primary text-primary-foreground shadow-paper has-[:focus-visible]:outline-ring mt-3 inline-flex h-12 cursor-pointer items-center rounded-full px-6 font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2"
      >
        {t("choose")}
        <input
          id={inputId}
          type="file"
          accept=".xml,.pdf,application/xml,text/xml,application/pdf"
          className="sr-only"
          disabled={busy}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f, "picker");
            e.target.value = "";
          }}
        />
      </label>
      <p className="text-muted-foreground mt-4 text-xs">{t("hint")}</p>
    </m.div>
  );
}
