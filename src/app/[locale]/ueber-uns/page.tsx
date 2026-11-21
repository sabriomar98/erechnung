import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/config/site";
import { Container, SectionHeader } from "@/components/ds/primitives";
import { Prose } from "@/components/content/prose";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { RulesVersions } from "@/components/content/rules-versions";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).locale !== "de") return {};
  return pageMetadata({
    locale: "de",
    href: "/ueber-uns",
    title: `Über uns & Methode – ${SITE_NAME}`,
    description:
      "Wer hinter E-Rechnungslupe steht, wie wir Inhalte prüfen und warum Ihre Rechnungsdatei Ihren Browser nie verlässt.",
    kicker: "Über uns",
  });
}

export default async function UeberUns({ params }: Props) {
  if ((await params).locale !== "de") notFound();
  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumbs locale="de" items={[{ label: "Über uns", href: "/ueber-uns" }]} />
      <div className="mt-8">
        <SectionHeader
          as="h1"
          eyebrow="Über uns"
          title={`${SITE_NAME}: Werkzeuge und Wissen zur E-Rechnung`}
        />
      </div>
      <Prose className="mt-8">
        <p>
          {SITE_NAME} ist ein Angebot von {OPERATOR_NAME}. Wir bauen kostenlose Werkzeuge, mit denen
          kleine Unternehmen, Handwerksbetriebe und Selbstständige E-Rechnungen lesen, prüfen und
          erstellen können – ohne Anmeldung und ohne ihre Daten aus der Hand zu geben.
        </p>
        <h2>Datenschutz als Prinzip</h2>
        <p>
          Rechnungsdateien werden ausschließlich in Ihrem Browser verarbeitet. Sie werden nicht
          hochgeladen und nicht gespeichert. Wir setzen keine Cookies ein.
        </p>
        <h2>Wie wir Inhalte prüfen</h2>
        <ul>
          <li>
            Rechtliche Aussagen stützen wir auf amtliche Quellen: BMF-Schreiben und -FAQ, UStG und
            UStDV.
          </li>
          <li>
            Fehlercodes übernehmen wir wörtlich aus den offiziellen Prüfregeln der KoSIT – nie aus
            dem Gedächtnis.
          </li>
          <li>
            Jede Seite zeigt ein Datum „Stand“; bei Änderungen der Rechtslage aktualisieren wir sie.
          </li>
          <li>Was wir nicht belegen können, veröffentlichen wir nicht.</li>
        </ul>
        <RulesVersions />
        <h2>Grenzen</h2>
        <p>
          Wir geben keine Steuer- oder Rechtsberatung. Der Viewer ist eine Lesehilfe: maßgeblich
          sind die strukturierten Daten der Originaldatei. Hinweise und Korrekturen senden Sie bitte
          an <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </Prose>
    </Container>
  );
}
