# Wöchentliche Search-Console-Routine (15 Minuten)

Property: `sc-domain:erechnungslupe.de` · Bing Webmaster Tools: Verifizierung per `NEXT_PUBLIC_BING_SITE_VERIFICATION`.

## Jede Woche

1. **Indexierung:** `index_report` (MCP) bzw. Search Console → Seiten. Soll: alle URLs der Sitemap „indexiert“. Notiere „Gefunden – zurzeit nicht indexiert“ und „Gecrawlt – zurzeit nicht indexiert“.
2. **Neue Suchanfragen:** Search Console → Leistung → Anfragen (letzte 7 Tage, Land Deutschland). Exportiere die Top 100 nach Impressionen.
3. **In `keyword-map.csv` eintragen:** Jede Anfrage mit ≥ 5 Impressionen, die noch nicht in der Karte steht, als neue Zeile (`status = idea`). Prüfe vorher, ob sie zu einer bestehenden URL gehört (kein neues Duplikat anlegen).
4. **Chancen:** Anfragen auf Position 8–20 mit vielen Impressionen → bestehende Seite erweitern (Abschnitt/FAQ) statt neue Seite.
5. **Fehlercodes:** Tauchen Codes auf, die wir nur im Hub haben (nicht erklärt), → neue Fehlerseite schreiben (Wortlaut kommt aus `rules.generated.json`).
6. **Technik:** `npm run seo:audit https://erechnungslupe.de` — muss „0 problem(s)“ melden.

## Nach jedem Release

- Neue Seiten stehen automatisch im Sitemap (`src/app/sitemap.ts` liest die Content-Registries). Sitemap in der Search Console erneut senden.
- Wichtige neue Seiten per URL-Prüfung → „Indexierung beantragen“ (max. wenige pro Tag).

## Quartalsweise

- `npm run rules` (neue KoSIT-Version?) → Versions-Konstanten in `scripts/extract-rules.mjs` aktualisieren, Tests laufen lassen, geänderte Regeltexte prüfen.
- „Stand“-Datum aller Ratgeber prüfen; Rechtsänderungen (BMF-FAQ, Gesetzgebung) nachziehen.
