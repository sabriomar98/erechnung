import { ArrowRight, ExternalLink } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/einvoice/format";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { ERROR_PAGES, getErrorPage } from "@/content/error-codes/pages";
import {
  getRule,
  RULES_SOURCE,
  type ErrorCodePage,
  type RuleFlag,
} from "@/content/error-codes/types";
import { Accordion } from "@/components/ds/accordion";
import { Container } from "@/components/ds/primitives";
import { buttonVariants } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { RelatedTopics } from "@/components/site/related-topics";
import { Callout, DataTable, Prose } from "./prose";
import { XmlDiff } from "./xml-diff";

const FLAG: Record<RuleFlag, { label: string; cls: string }> = {
  fatal: { label: "Fehler", cls: "bg-destructive-soft text-destructive" },
  warning: { label: "Warnung", cls: "bg-warning-soft text-warning" },
  information: { label: "Hinweis", cls: "bg-accent text-accent-foreground" },
};

const LEVEL_TEXT: Record<RuleFlag, string> = {
  fatal:
    "Das ist eine harte Regel („fatal“): Wird sie verletzt, gilt die Datei bei der Prüfung nach dieser Regel als fehlerhaft und sollte vor dem Versand korrigiert werden.",
  warning:
    "Das ist eine Warnung: Die Regel ist als „soll“ formuliert. Die Rechnung wird deshalb meist nicht abgelehnt, sollte aber korrigiert werden, wenn Ihr Empfänger strenge Prüfungen einsetzt.",
  information:
    "Das ist nur ein Hinweis („information“). Er verhindert nicht, dass die Datei als gültig bewertet wird, zeigt aber, was Empfänger oder Prüfprogramme bemängeln könnten.",
};

/** FAQ derived from the page data and the official rule flag — no invented facts. */
function buildFaq(p: ErrorCodePage) {
  const r = getRule(p.codes[0]);
  const id = r.id;
  return [
    { q: `Was bedeutet der Fehler ${id}?`, a: p.summary },
    {
      q: `Ist ${id} ein Fehler oder nur eine Warnung?`,
      a: `${id} hat in den offiziellen Prüfregeln die Stufe „${r.flag}“. ${LEVEL_TEXT[r.flag]}`,
    },
    { q: `Wie behebe ich ${id}?`, a: p.fix.join(" ") },
    {
      q: `Welche Felder der E-Rechnung sind bei ${id} betroffen?`,
      a: p.terms.map((t) => `${t.id} (${t.name})`).join(", ") + ".",
    },
  ];
}

const clipTest = (t: string) => (t.length > 900 ? `${t.slice(0, 900)} … (gekürzt)` : t);

export function ErrorCodePageView({ page: p, locale }: { page: ErrorCodePage; locale: Locale }) {
  const rules = p.codes.map(getRule);
  const primary = rules[0];
  const url = absoluteUrl(locale, { pathname: "/fehlercodes/[code]", params: { code: p.slug } });
  const faq = buildFaq(p);
  const related = p.related
    .map((s) => getErrorPage(s))
    .filter((x): x is ErrorCodePage => Boolean(x))
    .map((x) => ({
      href: { pathname: "/fehlercodes/[code]", params: { code: x.slug } } as const,
      title: `${x.codes[0]}: ${x.title}`,
    }));

  return (
    <Container className="py-10 sm:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: `${primary.id}: ${p.title}`,
          description: p.summary,
          inLanguage: "de",
          dateModified: p.updated,
          datePublished: p.updated,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
          citation: RULES_SOURCE.url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <Breadcrumbs
        locale={locale}
        items={[
          { label: "Fehlercodes", href: "/fehlercodes" },
          {
            label: primary.id,
            href: { pathname: "/fehlercodes/[code]", params: { code: p.slug } },
          },
        ]}
      />
      <article className="mt-8 max-w-4xl">
        <p className="text-primary font-mono text-[clamp(2.4rem,1.6rem+4vw,4.5rem)] leading-none font-semibold tracking-tight">
          {primary.id}
        </p>
        <h1 className="text-h2 mt-4 font-semibold text-balance">{p.title}</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          XRechnung-Fehlercode · Stand: {formatDate(p.updated, "de")} · Regeln: {RULES_SOURCE.name}
        </p>
        <p className="text-lead text-foreground mt-6 max-w-[68ch]">{p.summary}</p>

        <section className="mt-8" aria-labelledby="official-h">
          <h2
            id="official-h"
            className="text-brass text-xs font-semibold tracking-[0.12em] uppercase"
          >
            Offizielle Meldung{rules.length > 1 ? "en" : ""}
          </h2>
          <ul className="mt-3 space-y-3">
            {rules.map((r) => (
              <li key={r.id} className="paper rounded-xl p-5">
                <p className="flex flex-wrap items-center gap-2">
                  <code className="font-mono font-semibold">{r.id}</code>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${FLAG[r.flag].cls}`}
                  >
                    {FLAG[r.flag].label}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {r.set === "XRechnung" ? "XRechnung (CIUS)" : "EN 16931"}
                  </span>
                </p>
                <blockquote className="text-foreground/90 mt-2 text-sm leading-relaxed">
                  {r.message}
                </blockquote>
              </li>
            ))}
          </ul>
          <p className="text-muted-foreground mt-2 text-xs">
            Wortlaut unverändert aus der offiziellen KoSIT-Konfiguration (Schematron).
          </p>
        </section>

        <Prose className="mt-2">
          <h2>Was bedeutet der Fehler?</h2>
          <p>{p.summary}</p>
          <DataTable
            caption="Betroffene Felder der EN 16931"
            head={["Feld", "Bedeutung"]}
            rows={p.terms.map((t) => [<code key={t.id}>{t.id}</code>, t.name])}
          />

          <h2>Woran liegt es meistens?</h2>
          <ul>
            {p.causes.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>

          <h2>So beheben Sie den Fehler</h2>
          <ol>
            {p.fix.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>

          <h2>Beispiel: fehlerhaftes und korrigiertes XML</h2>
          <p>Gezeigt ist die Syntax UBL; die Änderung ist in CII sinngemäß dieselbe.</p>
        </Prose>
        <XmlDiff wrong={p.xml.wrong} fixed={p.xml.fixed} />
        {p.xml.note && <p className="text-muted-foreground mt-3 text-sm">{p.xml.note}</p>}

        <section className="mt-12 max-w-[68ch]" aria-labelledby="check-h">
          <h2 id="check-h" className="text-h2 font-semibold">
            So prüfen Sie die Korrektur
          </h2>
          <ol className="[&>li]:marker:text-brass mt-4 space-y-2 pl-5 leading-relaxed [&>li]:list-decimal">
            <li>
              Erzeugen Sie die Rechnung nach der Korrektur neu – ändern Sie nie nur die XML-Datei
              von Hand, wenn Ihr Programm sie erzeugt.
            </li>
            <li>
              Öffnen Sie die neue Datei im{" "}
              <Link href="/e-rechnung-viewer" className="text-primary underline">
                Viewer
              </Link>{" "}
              und kontrollieren Sie die betroffenen Felder ({p.terms.map((t) => t.id).join(", ")}).
            </li>
            <li>
              Prüfen Sie sie mit dem Validator Ihres Programms oder dem Validator Ihres Empfängers
              erneut.
            </li>
            <li>
              Bei weiteren Meldungen suchen Sie den Code im{" "}
              <Link href="/fehlercodes" className="text-primary underline">
                Verzeichnis der Fehlercodes
              </Link>
              .
            </li>
          </ol>
        </section>

        <section className="mt-12 max-w-[68ch]" aria-labelledby="tech-h">
          <h2 id="tech-h" className="text-h2 font-semibold">
            Technisch: So prüft die Regel
          </h2>
          <p className="text-muted-foreground mt-3">
            Die Prüfregel ist im offiziellen Schematron als XPath-Ausdruck formuliert. Der Fehler
            tritt auf, wenn der Ausdruck für die jeweilige Stelle der Rechnung nicht erfüllt ist.
            Das ist der unveränderte Ausdruck aus der KoSIT-Konfiguration:
          </p>
          {rules.map((r) => (
            <details key={r.id} className="border-line mt-3 rounded-xl border p-4">
              <summary className="cursor-pointer font-medium">
                <code className="font-mono">{r.id}</code> – Prüfausdruck anzeigen
              </summary>
              {(["UBL", "CII"] as const).map((syn) =>
                r.tests[syn] ? (
                  <div key={syn} className="mt-3">
                    <p className="text-brass text-xs font-semibold tracking-[0.12em] uppercase">
                      {syn}
                    </p>
                    <pre className="bg-muted mt-1 overflow-x-auto rounded-lg p-3 font-mono text-xs leading-relaxed break-words whitespace-pre-wrap">
                      {clipTest(r.tests[syn]!)}
                    </pre>
                  </div>
                ) : null,
              )}
            </details>
          ))}
        </section>

        <section className="mt-12" aria-labelledby="faq-h">
          <h2 id="faq-h" className="text-h2 font-semibold">
            Häufige Fragen zu {primary.id}
          </h2>
          <div className="mt-6">
            <Accordion items={faq} />
          </div>
        </section>

        <Callout type="tip" title="Datei selbst ansehen">
          <p>
            Öffnen Sie Ihre Rechnung im Viewer, um die betroffenen Felder zu sehen. Eine
            automatische Prüfung gegen alle offiziellen Regeln (Validator) folgt in Kürze.
          </p>
        </Callout>
        <Link
          href="/e-rechnung-viewer"
          className={buttonVariants({ size: "lg", className: "mt-5" })}
        >
          Datei im Viewer öffnen <ArrowRight aria-hidden="true" />
        </Link>

        <p className="text-muted-foreground mt-10 text-sm">
          Quelle:{" "}
          <a
            href={RULES_SOURCE.url}
            target="_blank"
            rel="noopener"
            className="link-underline text-primary inline-flex items-center gap-1"
          >
            KoSIT Validator-Konfiguration XRechnung{" "}
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
          . Keine Steuerberatung. Angaben ohne Gewähr.
        </p>
        <RelatedTopics
          items={[
            ...related,
            {
              href: "/fehlercodes",
              title: "Alle XRechnung-Fehlercodes",
              description: `${ERROR_PAGES.length} erklärte Seiten, alle offiziellen Regeln.`,
            },
          ]}
        />
      </article>
    </Container>
  );
}
