import type { ReactNode } from "react";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { Chip, Container, Eyebrow } from "@/components/ds/primitives";

/** Visible marker for data the operator still has to provide. Grep for "TODO-IMPRESSUM". */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <mark
      data-placeholder="TODO-IMPRESSUM"
      className="bg-warning-soft text-foreground ring-warning/40 rounded px-1 ring-1"
    >
      [{children}]
    </mark>
  );
}

export function LegalPage({
  eyebrow,
  title,
  stand,
  children,
}: {
  eyebrow: string;
  title: string;
  stand: string;
  children: ReactNode;
}) {
  return (
    <>
      <ReadingProgress />
      <Container className="py-14 sm:py-20">
        <article className="mx-auto max-w-[68ch]">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="text-h1 mt-3 font-semibold">{title}</h1>
          <Chip className="mt-5 font-mono">{stand}</Chip>
          <div className="text-foreground/90 [&_a]:text-primary [&_h2]:border-line [&_h2]:text-h3 [&_li]:marker:text-brass mt-10 leading-relaxed [&_a]:underline [&_h2]:mt-12 [&_h2]:mb-3 [&_h2]:border-t [&_h2]:pt-8 [&_h2]:font-semibold [&_li]:mt-2 [&_li]:ml-5 [&_li]:list-disc [&_p]:mt-4 [&>h2:first-child]:mt-0 [&>h2:first-child]:border-0 [&>h2:first-child]:pt-0">
            {children}
          </div>
        </article>
      </Container>
    </>
  );
}
