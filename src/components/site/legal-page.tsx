import type { ReactNode } from "react";

/** Visible marker for data the operator still has to provide. Grep for "TODO-IMPRESSUM". */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark data-placeholder="TODO-IMPRESSUM" className="bg-warning/15 text-foreground rounded px-1">
      [{children}]
    </mark>
  );
}

export function LegalPage({
  title,
  stand,
  children,
}: {
  title: string;
  stand: string;
  children: ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-3">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-muted-foreground mt-1 text-sm">{stand}</p>
      {children}
    </article>
  );
}
