import { cn } from "cn";
import type { ComponentProps, ReactNode } from "react";

/** Small caps label above headings (brass, tracked). */
export function Eyebrow({ className, ...p }: ComponentProps<"p">) {
  return (
    <p
      className={cn("text-brass text-xs font-semibold tracking-[0.12em] uppercase", className)}
      {...p}
    />
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  as: H = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <H className={cn("mt-3 font-semibold text-balance", H === "h1" ? "text-h1" : "text-h2")}>
        {title}
      </H>
      {lead && <p className="text-lead text-muted-foreground mt-4">{lead}</p>}
    </div>
  );
}

/** Paper sheet surface: warm card, hairline border, layered soft shadow. */
export function Paper({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("paper rounded-xl", className)} {...p} />;
}

export function Chip({ className, ...p }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "border-line bg-card inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium",
        className,
      )}
      {...p}
    />
  );
}

/** Shimmering placeholder. Fixed dimensions come from className (no layout shift). */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("bg-muted relative overflow-hidden rounded-md", className)}
    >
      <div className="via-card/70 absolute inset-0 -translate-x-full animate-[shimmer_1.6s_infinite] bg-gradient-to-r from-transparent to-transparent motion-reduce:hidden" />
    </div>
  );
}

export function Container({ className, ...p }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8", className)} {...p} />;
}
