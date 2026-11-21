# Launch-Kit — E-Rechnungslupe

Du veröffentlichst selbst. Grundregeln: nützlich vor werblich, **offenlegen, dass es dein eigenes Projekt ist**, die Regeln jeder Community vorher lesen (viele erlauben Eigenwerbung nur in bestimmten Threads), nie dieselbe Nachricht copy-paste in mehrere Foren am selben Tag.
Alle Texte unten: vor Veröffentlichung von einer deutschen Muttersprachlerin / einem Muttersprachler gegenlesen lassen.

## 1. Kurztexte (Deutsch)

### A) Handwerker-Forum / Facebook-Gruppe „Handwerk & Selbstständigkeit“

> **E-Rechnung bekommen und nur eine XML-Datei? So lesen Sie sie kostenlos**
> Seit 2025 müssen alle Betriebe E-Rechnungen empfangen können – oft kommt dann nur eine .xml-Datei, die man nicht öffnen kann. Ich habe ein kostenloses Werkzeug gebaut, das XRechnung und ZUGFeRD als normale Rechnung anzeigt (mit „Als PDF speichern“). Ohne Anmeldung, und die Datei wird nicht hochgeladen, sondern nur im Browser gelesen: https://erechnungslupe.de/xrechnung-oeffnen
> (Transparenz: Das Projekt ist von mir. Fehler oder Wünsche gern melden.)

### B) r/Selbststaendig

> **Ab 2027 E-Rechnung ausstellen? Zusammenfassung der Fristen (mit Quellen)**
> Ich habe die BMF-FAQ durchgearbeitet und die Eckpunkte zusammengefasst: Empfangen seit 1.1.2025 für alle, Ausstellen ab 1.1.2027 bei > 800.000 € Vorjahresumsatz, sonst ab 2028; Kleinunternehmer sind vom Ausstellen befreit. Alles mit Links zu BMF/UStG: https://erechnungslupe.de/ratgeber/e-rechnung-pflicht-2027 — Korrekturen willkommen. (Ist mein Projekt; es gibt dort auch einen kostenlosen Viewer.)

### C) r/de_EDV

> **Kleines Tool: XRechnung/ZUGFeRD im Browser anzeigen, ohne Upload**
> Parsing (UBL/CII) und PDF-Export laufen komplett clientseitig in einem Web Worker, keine Server-Verarbeitung. Die Fehlercodes-Seiten (BR-DE-15 & Co.) ziehen den Wortlaut automatisch aus der offiziellen KoSIT-Konfiguration. Feedback zu Randfällen (exotische UBL-Dateien) hilft mir: https://erechnungslupe.de

### D) LinkedIn (Buchhaltung / Steuerberatung)

> **„BR-DE-15: Buyer reference fehlt“ — und jetzt?**
> Wer XRechnungen prüft, sieht diese Meldungen ständig. Ich habe die häufigsten Fehlercodes verständlich erklärt, mit offiziellem Wortlaut (KoSIT), Ursache und korrigiertem XML: https://erechnungslupe.de/fehlercodes — gedacht als Nachschlagewerk für Kanzleien und Buchhaltung. Hinweise zu Lücken gern in die Kommentare.

### E) Buchhaltungs-Community (z. B. Gruppen zu DATEV/lexoffice)

> **Checkliste: E-Rechnung empfangen – was müssen wir ab sofort können?**
> E-Mail-Postfach genügt, XML muss lesbar sein, Original 8 Jahre unverändert aufbewahren. Die Kurzfassung mit Quellen: https://erechnungslupe.de/ratgeber/e-rechnung-empfangen

### F) Facebook-Gruppe Kleinunternehmer

> **Kleinunternehmer und E-Rechnung: Müssen wir etwas tun?**
> Kurz: Ausstellen nein, Empfangen ja. Was das praktisch heißt (und die neuen Grenzen 25.000 / 100.000 €): https://erechnungslupe.de/ratgeber/e-rechnung-kleinunternehmer

## 2. Verzeichnisse für kostenlose Tools

**Vor dem Einreichen jeweils die aktuellen Aufnahmebedingungen prüfen** — ich habe sie nicht einzeln verifiziert.

- Product Hunt (Ankündigung siehe unten)
- AlternativeTo (Eintrag zu „ELSTER E-Rechnungsviewer“ / ähnlichen Viewern als Alternative)
- SaaSHub
- Hacker News: „Show HN“ (englischer Titel, technischer Fokus: clientseitiges Schematron/WASM)
- Indie Hackers (Produktseite)
- GitHub: passende „awesome“-Listen zu E-Invoicing (nur wenn der Code veröffentlicht wird)
- Deutschsprachige Tool-Listen: Blogs mit „kostenlose Tools für Selbstständige“ per E-Mail anschreiben (Beitrag anbieten statt nur bitten)

## 3. Product Hunt (EN)

**Name:** E-Rechnungslupe
**Tagline:** Open German e-invoices (XRechnung, ZUGFeRD) in your browser — nothing is uploaded
**Description:** Germany makes e-invoicing mandatory (receiving since 2025, issuing from 2027/2028). Most people receive an unreadable XML file. E-Rechnungslupe shows XRechnung (UBL/CII) and ZUGFeRD/Factur-X as a clear invoice, exports a readable PDF, and runs entirely in your browser. Free, no sign-up. A validator and generator are on the way.
**First comment:** I'm the maker. The rules explainer pages pull the exact wording from the official KoSIT validator configuration, so error codes are never paraphrased from memory. Feedback on odd real-world files is very welcome.

## 4. Linkable Assets (3 Ideen)

1. **Offizieller Kalender 2025–2028 zum Ausdrucken (PDF, 1 Seite)** — Fristen für Empfang/Ausstellung, 800.000-€-Grenze, Ausnahmen; mit Quellen. Zielgruppe: Steuerberater, Kammern, Verbände (Verlinkung/Aushang).
2. **Checkliste „E-Rechnung bereit?“ (PDF)** — 12 Punkte (Postfach, Viewer, Stammdaten, Leitweg-ID, Archiv, Testrechnung). Zum Download gegen nichts (kein Formular).
3. **„Die 20 häufigsten XRechnung-Fehler“** — Auswertung der Fehlercode-Seiten (nach Suchanfragen aus der Search Console, sobald Daten vorliegen) mit Grafik; Pressemitteilung an Handwerks- und Steuerfachmedien.

## 5. Reihenfolge-Vorschlag

1. Woche 1: Seiten indexiert sehen (Search Console), Texte A + E (Nischengruppen).
2. Woche 2: B, F, LinkedIn D.
3. Ab Mitte Dezember (Peak): Calendar-PDF (Idee 1) + Pressekontakt zu Handwerkskammern.
4. Product Hunt erst, wenn Validator veröffentlicht ist (stärkeres Produkt).
