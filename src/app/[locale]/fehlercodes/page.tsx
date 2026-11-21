import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { ERROR_PAGES } from "@/content/error-codes/pages";
import { allRules, getRule, RULES_SOURCE, type RuleFlag } from "@/content/error-codes/types";
import { Container, SectionHeader } from "@/components/ds/primitives";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).locale !== "de") return {};
  return pageMetadata({
    locale: "de",
    href: "/fehlercodes",
    title: "XRechnung Fehlercodes: BR-DE, BR-CO & Co. erklärt",
    description:
      "Alle XRechnung-Fehlercodes mit Ursache, Lösung und korrigiertem XML: BR-DE-15, BR-CO-10, BR-S-08 und mehr – Wortlaut direkt aus den offiziellen KoSIT-Regeln.",
    kicker: "Fehlercodes",
  });
}

const FLAG_LABEL: Record<RuleFlag, string> = {
  fatal: "Fehler",
  warning: "Warnung",
  information: "Hinweis",
};

export default async function FehlercodesHub({ params }: Props) {
  if ((await params).locale !== "de") notFound();
  const explained = new Map<string, string>();
  for (const p of ERROR_PAGES) for (const c of p.codes) explained.set(c, p.slug);
  const german = allRules().filter((r) => r.set === "XRechnung" && /^BR-DE-/.test(r.id));
  const core = allRules().filter((r) => /^BR-(CO|CL)-|^BR-\d|^BR-(S|Z|E|AE|IC|G|O)-/.test(r.id));

  const row = (id: string) => {
    const r = getRule(id);
    const slug = explained.get(id);
    return (
      <li
        key={id}
        className="border-line flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t py-2.5 first:border-0"
      >
        {slug ? (
          <Link
            href={{ pathname: "/fehlercodes/[code]", params: { code: slug } }}
            className="text-primary font-mono font-semibold underline underline-offset-2"
          >
            {id}
          </Link>
        ) : (
          <code className="font-mono font-semibold">{id}</code>
        )}
        <span className="text-muted-foreground text-xs">{FLAG_LABEL[r.flag]}</span>
        <span className="text-foreground/85 min-w-0 flex-1 basis-80 text-sm">
          {r.message.slice(0, 160)}
          {r.message.length > 160 ? "…" : ""}
        </span>
      </li>
    );
  };

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "XRechnung Fehlercodes",
          url: absoluteUrl("de", "/fehlercodes"),
          hasPart: ERROR_PAGES.map((p) => ({
            "@type": "Article",
            headline: `${p.codes[0]}: ${p.title}`,
            url: absoluteUrl("de", { pathname: "/fehlercodes/[code]", params: { code: p.slug } }),
          })),
        }}
      />
      <Breadcrumbs locale="de" items={[{ label: "Fehlercodes", href: "/fehlercodes" }]} />
      <div className="mt-8">
        <SectionHeader
          as="h1"
          eyebrow="Fehlercodes"
          title="XRechnung Fehlercodes erklärt"
          lead={`Wenn ein Validator „BR-DE-15“ meldet, steht hier, was gemeint ist und wie Sie es beheben. Der Wortlaut stammt unverändert aus den offiziellen Regeln (${RULES_SOURCE.name}).`}
        />
      </div>

      <section className="mt-12" aria-labelledby="explained-h">
        <h2 id="explained-h" className="text-h3 font-semibold">
          Ausführlich erklärt ({ERROR_PAGES.length} Seiten)
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {ERROR_PAGES.map((p) => (
            <li key={p.slug}>
              <Link
                href={{ pathname: "/fehlercodes/[code]", params: { code: p.slug } }}
                className="paper spotlight hover:bg-accent/60 flex h-full flex-col rounded-xl p-5 transition-colors"
              >
                <span className="text-primary font-mono font-semibold">{p.codes.join(" · ")}</span>
                <span className="mt-1 font-medium">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="de-h">
        <h2 id="de-h" className="text-h3 font-semibold">
          Alle deutschen XRechnung-Regeln (BR-DE)
        </h2>
        <ul className="mt-4">{german.map((r) => row(r.id))}</ul>
      </section>

      <section className="mt-14" aria-labelledby="core-h">
        <h2 id="core-h" className="text-h3 font-semibold">
          Regeln der europäischen Norm EN 16931 (Auswahl)
        </h2>
        <p className="text-muted-foreground mt-2 text-sm">
          BR-, BR-CO-, BR-CL- und Steuerkategorie-Regeln ({core.length} Stück). Die Meldungen sind
          im englischen Originalwortlaut.
        </p>
        <details className="mt-4">
          <summary className="text-primary cursor-pointer font-medium">
            Alle {core.length} Regeln anzeigen
          </summary>
          <ul className="mt-3">{core.map((r) => row(r.id))}</ul>
        </details>
      </section>
    </Container>
  );
}
