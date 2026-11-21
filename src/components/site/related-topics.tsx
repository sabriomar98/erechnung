import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { PageHref } from "@/lib/seo";

export type RelatedLink = { href: PageHref; title: string; description?: string };

/** "Verwandte Themen" block — descriptive anchors only (SEO & Content Rules). */
export function RelatedTopics({
  items,
  title = "Verwandte Themen",
}: {
  items: RelatedLink[];
  title?: string;
}) {
  if (!items.length) return null;
  return (
    <section aria-labelledby="related-h" className="no-print border-line mt-16 border-t pt-10">
      <h2 id="related-h" className="text-h3 font-semibold">
        {title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {items.map((r, i) => (
          <li key={i}>
            <Link
              href={r.href as never}
              className="paper spotlight group hover:bg-accent/60 flex h-full items-start justify-between gap-3 rounded-xl p-5 transition-colors"
            >
              <span>
                <span className="font-medium">{r.title}</span>
                {r.description && (
                  <span className="text-muted-foreground mt-1 block text-sm">{r.description}</span>
                )}
              </span>
              <ArrowRight
                className="text-brass mt-1 size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
