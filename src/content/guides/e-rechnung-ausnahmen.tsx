import NextLink from "next/link";
import { Callout, DataTable } from "@/components/content/prose";
import { SRC } from "./sources";
import type { Guide } from "./types";

export const eAusnahmen: Guide = {
  slug: "e-rechnung-ausnahmen",
  keyword: "e rechnung ausnahmen",
  title: "E-Rechnung Ausnahmen: Wann PDF & Papier erlaubt bleiben",
  description:
    "Ausnahmen von der E-Rechnungspflicht: Kleinbeträge bis 250 €, Fahrausweise, Kleinunternehmer, Privatkunden, Vereine, steuerfreie Umsätze. Übersicht mit Beispielen.",
  h1: "Ausnahmen von der E-Rechnungspflicht: Wann PDF und Papier erlaubt bleiben",
  summary:
    "Keine E-Rechnung ist nötig bei Rechnungen an Privatkunden, bei vielen steuerfreien Umsätzen, bei Kleinbetragsrechnungen bis 250 € brutto, bei Fahrausweisen, bei Leistungen von Kleinunternehmern und bei Leistungen an juristische Personen, die keine Unternehmer sind.",
  lead: (
    <p>
      <strong>
        Keine E-Rechnung brauchen Sie bei Rechnungen an Privatkunden, bei vielen steuerfreien
        Umsätzen, bei Kleinbetragsrechnungen bis 250 € brutto, bei Fahrausweisen, bei Leistungen von
        Kleinunternehmern und bei Leistungen an juristische Personen, die keine Unternehmer sind.
      </strong>{" "}
      In diesen Fällen bleibt eine Papier- oder PDF-Rechnung zulässig.
    </p>
  ),
  published: "2026-11-21",
  updated: "2026-11-21",
  takeaways: [
    <>
      Die Pflicht gilt nur für Rechnungen <strong>zwischen inländischen Unternehmern</strong>.
    </>,
    <>
      <strong>Kleinbetragsrechnungen</strong> bis 250 € brutto: keine E-Rechnung nötig (§ 33 UStDV).
    </>,
    <>
      <strong>Kleinunternehmer</strong> sind dauerhaft vom Ausstellen befreit (§ 34a UStDV).
    </>,
    <>
      <strong>Fahrausweise</strong>, die als Rechnung gelten, sind ausgenommen (§ 34 UStDV).
    </>,
    <>
      Die Ausnahmen betreffen nur das <strong>Ausstellen</strong> – empfangen müssen alle
      Unternehmen E-Rechnungen können.
    </>,
  ],
  sections: [
    {
      id: "uebersicht",
      title: "Welche Ausnahmen gibt es von der E-Rechnungspflicht?",
      body: (
        <>
          <p>Das BMF unterscheidet zwei Gruppen von Ausnahmen:</p>
          <DataTable
            caption="Ausnahmen im Überblick"
            head={["Fall", "Warum keine E-Rechnung?", "Rechtsgrundlage"]}
            rows={[
              [
                "Rechnung an Privatkunden (B2C)",
                "keine umsatzsteuerliche Rechnungspflicht nach den E-Rechnungsregeln",
                "§ 14 UStG",
              ],
              [
                "viele steuerfreie Umsätze (z. B. Finanzdienstleistungen, Wohnungsvermietung)",
                "Rechnung regelmäßig freiwillig",
                "§ 4 Nr. 8–29 UStG",
              ],
              ["Kleinbetragsrechnung bis 250 € brutto", "sonstige Rechnung erlaubt", "§ 33 UStDV"],
              ["Fahrausweis als Rechnung", "sonstige Rechnung erlaubt", "§ 34 UStDV"],
              ["Leistung eines Kleinunternehmers", "sonstige Rechnung erlaubt", "§ 34a UStDV"],
              [
                "Leistung an juristische Person, die kein Unternehmer ist",
                "sonstige Rechnung erlaubt",
                "BMF-FAQ 4",
              ],
              [
                "bestimmte Grundstücksleistungen an Privatpersonen",
                "sonstige Rechnung erlaubt",
                "BMF-FAQ 4",
              ],
            ]}
          />
        </>
      ),
    },
    {
      id: "kleinbetrag",
      title: "Gilt die E-Rechnungspflicht für Kleinbetragsrechnungen bis 250 Euro?",
      body: (
        <>
          <p>
            Nein. Rechnungen über Kleinbeträge bis <strong>250 € brutto</strong> dürfen weiterhin
            als Papier- oder PDF-Rechnung ausgestellt werden. Typisch sind Kassenbons im Baumarkt,
            an der Tankstelle oder im Restaurant.
          </p>
          <Callout type="warn" title="Vorsicht über 250 Euro">
            <p>
              Liegt der Betrag darüber, gilt die normale Pflicht. Laut BMF kann dann sogar für ein
              Geschäftsessen oder einen Materialeinkauf im Baumarkt eine E-Rechnung nötig sein –
              sofern der Aussteller keine Übergangsregel nutzt.
            </p>
          </Callout>
        </>
      ),
    },
    {
      id: "kleinunternehmer",
      title: "Sind Kleinunternehmer von der E-Rechnung befreit?",
      body: (
        <>
          <p>
            Beim <strong>Ausstellen</strong> ja – dauerhaft. Beim <strong>Empfangen</strong> nein:
            Auch Kleinunternehmer müssen E-Rechnungen seit 2025 entgegennehmen können. Alles Weitere
            im Ratgeber{" "}
            <NextLink href="/ratgeber/e-rechnung-kleinunternehmer">
              E-Rechnung für Kleinunternehmer
            </NextLink>
            .
          </p>
        </>
      ),
    },
    {
      id: "privatkunden",
      title: "Brauchen Privatkunden eine E-Rechnung?",
      body: (
        <>
          <p>
            Nein. Die Pflicht betrifft nur Umsätze zwischen inländischen Unternehmern. Ein
            Handwerker, der für einen Privathaushalt arbeitet, kann weiter eine Papier- oder
            PDF-Rechnung schicken.
          </p>
          <p>
            Aufpassen müssen Betriebe mit gemischter Kundschaft: Für Geschäftskunden gelten die
            E-Rechnungsregeln, für Privatkunden nicht. Viele Programme erzeugen deshalb je nach
            Kunde ein anderes Format.
          </p>
        </>
      ),
    },
    {
      id: "vereine",
      title: "Müssen Vereine E-Rechnungen ausstellen?",
      body: (
        <>
          <p>
            Soweit ein Verein unternehmerisch tätig ist (z. B. Vereinsgaststätte, Sponsoring),
            gelten für diesen Bereich die allgemeinen Regeln. Er muss dann E-Rechnungen empfangen
            und – nach den Übergangsfristen – auch ausstellen können.
          </p>
          <p>
            Leistungen <em>an</em> einen Verein, der kein Unternehmer ist, sind dagegen ausgenommen:
            Dort genügt eine sonstige Rechnung.
          </p>
        </>
      ),
    },
    {
      id: "fahrausweise",
      title: "Was gilt für Fahrausweise und Tickets?",
      body: (
        <>
          <p>
            Fahrausweise, die nach § 34 UStDV als Rechnung gelten (z. B. Bahn- oder Bustickets),
            sind von der E-Rechnungspflicht ausgenommen.
          </p>
        </>
      ),
    },
    {
      id: "empfang-trotzdem",
      title: "Muss ich trotz Ausnahme E-Rechnungen empfangen?",
      body: (
        <>
          <p>
            Ja. Alle Ausnahmen betreffen nur das Ausstellen. Jedes inländische Unternehmen muss
            E-Rechnungen von Lieferanten empfangen können – ein E-Mail-Postfach und ein{" "}
            <NextLink href="/e-rechnung-viewer">Viewer</NextLink> genügen dafür.
          </p>
        </>
      ),
    },
  ],
  faq: [
    {
      q: "Brauche ich für eine Rechnung unter 250 Euro eine E-Rechnung?",
      a: "Nein. Kleinbetragsrechnungen bis 250 € brutto dürfen weiter als Papier- oder PDF-Rechnung ausgestellt werden (§ 33 UStDV).",
    },
    {
      q: "Müssen Rechnungen an Privatkunden E-Rechnungen sein?",
      a: "Nein. Die E-Rechnungspflicht gilt nur zwischen inländischen Unternehmern.",
    },
    {
      q: "Sind Kleinunternehmer von der E-Rechnungspflicht befreit?",
      a: "Vom Ausstellen ja (§ 34a UStDV), vom Empfangen nein.",
    },
    {
      q: "Müssen Vereine E-Rechnungen ausstellen?",
      a: "Nur für ihren unternehmerischen Bereich. Leistungen an einen nichtunternehmerischen Verein sind ausgenommen.",
    },
    {
      q: "Gilt die Ausnahme auch für Bahntickets?",
      a: "Ja. Fahrausweise, die als Rechnung gelten (§ 34 UStDV), sind ausgenommen.",
    },
    {
      q: "Muss ein Arzt E-Rechnungen ausstellen?",
      a: "Für viele steuerfreie Heilbehandlungen ist eine Rechnung umsatzsteuerlich freiwillig, dann gilt die E-Rechnungspflicht nicht. Empfangen muss die Praxis E-Rechnungen aber können.",
    },
  ],
  sources: [SRC.bmfFaq, SRC.ustdv33, SRC.ustdv34, SRC.ustdv34a, SRC.ustg14],
  related: [
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-pflicht-2027" } },
      title: "E-Rechnung Pflicht 2027",
      description: "Zeitplan und 800.000-€-Grenze.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "e-rechnung-kleinunternehmer" } },
      title: "E-Rechnung für Kleinunternehmer",
      description: "Was nach § 19 UStG gilt.",
    },
    {
      href: { pathname: "/ratgeber/[slug]", params: { slug: "ist-pdf-eine-e-rechnung" } },
      title: "Ist eine PDF eine E-Rechnung?",
      description: "Wann PDF genügt – und wann nicht.",
    },
    {
      href: "/glossar",
      title: "Glossar E-Rechnung",
      description: "Begriffe von EN 16931 bis Leitweg-ID.",
    },
  ],
  cta: {
    title: "Eine E-Rechnung erhalten?",
    text: "Auch wenn Sie selbst keine ausstellen müssen: Lesen können Sie jede XRechnung und ZUGFeRD hier kostenlos.",
    label: "E-Rechnung öffnen",
    href: "/e-rechnung-viewer",
  },
};
