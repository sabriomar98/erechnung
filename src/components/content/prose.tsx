import { cn } from "cn";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";

/** Editorial typography for long-form content (guides, error pages, tool explanations). */
export function Prose({ className, ...p }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "text-foreground/90 max-w-[68ch] leading-relaxed",
        "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2",
        "[&_h2]:text-h2 [&_h2]:text-foreground [&_h2]:mt-14 [&_h2]:scroll-mt-24 [&_h2]:font-semibold",
        "[&_h3]:text-h3 [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:font-semibold",
        "[&_ul>li]:marker:text-brass [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul>li]:list-disc",
        "[&_ol>li]:marker:text-brass [&_ol]:mt-4 [&_ol]:space-y-2 [&_ol]:pl-5 [&_ol>li]:list-decimal",
        "[&_strong]:text-foreground [&_code]:bg-muted [&_code]:rounded [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_strong]:font-semibold",
        className,
      )}
      {...p}
    />
  );
}

const CALLOUT = {
  info: { icon: Info, cls: "border-primary/25 bg-accent/60" },
  tip: { icon: Lightbulb, cls: "border-brass/40 bg-brass-soft" },
  warn: { icon: AlertTriangle, cls: "border-warning/40 bg-warning-soft" },
} as const;

export function Callout({
  type = "info",
  title,
  children,
}: {
  type?: keyof typeof CALLOUT;
  title?: string;
  children: ReactNode;
}) {
  const { icon: Icon, cls } = CALLOUT[type];
  return (
    <aside className={cn("mt-6 flex gap-3 rounded-xl border p-5", cls)}>
      <Icon className="mt-0.5 size-5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
      <div className="[&>p:first-child]:mt-0">
        {title && <p className="text-foreground font-semibold">{title}</p>}
        {children}
      </div>
    </aside>
  );
}

/** Responsive data table: scrolls horizontally inside its own box on phones (no page overflow). */
export function DataTable({
  caption,
  head,
  rows,
}: {
  caption?: string;
  head: ReactNode[];
  rows: ReactNode[][];
}) {
  return (
    <div className="border-line mt-6 overflow-x-auto rounded-xl border">
      <table className="w-full min-w-[520px] text-left text-sm">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead className="bg-muted">
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col" className="text-foreground px-4 py-3 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-line border-t align-top">
              {r.map((c, j) => (
                <td key={j} className="px-4 py-3">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function KeyTakeaways({
  items,
  title = "Das Wichtigste in Kürze",
}: {
  items: ReactNode[];
  title?: string;
}) {
  return (
    <section className="paper mt-8 rounded-xl p-6" aria-labelledby="takeaways-h">
      <h2 id="takeaways-h" className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">
        {title}
      </h2>
      <ul className="[&>li]:marker:text-brass mt-3 space-y-2.5 pl-5 [&>li]:list-disc">
        {items.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    </section>
  );
}
