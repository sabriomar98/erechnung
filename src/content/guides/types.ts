import type { ReactNode } from "react";
import type { RelatedLink } from "@/components/site/related-topics";
import type { PageHref } from "@/lib/seo";

export interface GuideSection {
  id: string;
  /** Phrase it like the question people type. */
  title: string;
  body: ReactNode;
}

export interface Guide {
  slug: string;
  /** Primary keyword (must match docs/seo/keyword-map.csv). */
  keyword: string;
  /** <title>, ≤ 60 characters, keyword first. */
  title: string;
  /** Meta description, ≤ 155 characters, with a call to action. */
  description: string;
  h1: string;
  /** Direct answer in the first two sentences (featured snippets / AI answers). */
  lead: ReactNode;
  /** Plain-text version of the lead for teasers and JSON-LD. */
  summary: string;
  published: string; // ISO date
  updated: string; // ISO date
  takeaways: ReactNode[];
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  sources: { label: string; url: string }[];
  related: RelatedLink[];
  cta: { title: string; text: string; label: string; href: PageHref };
}
