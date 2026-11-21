# PROGRESS — journal de bord

## Sprint en cours : refonte design (avant Sprint 2)

Statut : **direction B « Papier & Siegel » appliquée** (choix d'Omar le 18/11/2026). Prochaine étape : Sprint 2 (Validator).

### Déploiements

- Projet Vercel `erechnung` (scope perso `sabriomar2021-gmailcoms-projects`), région fonctions `fra1` (`vercel.json`).
- Production : **https://erechnungslupe.de** (Namecheap → DNS Cloudflare, nuage gris → Vercel). `www` → apex en 308 (corrigé le 21/11/2026), `NEXT_PUBLIC_SITE_URL=https://erechnungslupe.de`. Indexation **activée** (`NEXT_PUBLIC_ALLOW_INDEXING=true`, 21/11/2026). Sitemap soumis le 21/11 : 4 URLs, 0 erreur. E-mail `kontakt@` : Cloudflare Email Routing → Gmail, envoi via Resend (domaine vérifié, région eu-west-1, DKIM/SPF/DMARC). Propriété Search Console `sc-domain:erechnungslupe.de` vérifiée.
- Dernière preview (protégée par Vercel Auth) : voir le dernier `vercel deploy` (redesign B).
- GitHub : pas encore de dépôt distant (`gh` absent) → CI GitHub Actions écrite mais jamais exécutée.
- Neon : pas encore intégré (nécessaire au Sprint 4 seulement).

### Fait

**Sprint 0 (2026-11-18)**

- [x] Versions vérifiées, install sans conflit (ESLint 9.39.5 : eslint-config-next n'accepte pas encore ESLint 10 ; TS 6.0.3).
- [x] Spikes : validation navigateur (parité KoSIT 86/86), génération, extraction PDF, parsing.
- [x] Outillage : Prettier, Husky + lint-staged, Vitest, Playwright, CI (`.github/workflows/ci.yml`).
- [x] i18n de/en (allemand sans préfixe, slugs anglais), layout, pages légales.

**Sprint 1 — Viewer (2026-11-18)**

- [x] Modèle EN 16931 normalisé + lecture UBL/CII/PDF ZUGFeRD dans un Web Worker (`src/lib/einvoice`).
- [x] Viewer `/e-rechnung-viewer` (`/en/e-invoice-viewer`) : glisser-déposer, détection format/profil, alerte MINIMUM/BASIC-WL (BMF FAQ 7), export PDF lisible (pdf-lib), impression, lien à partager, exemples.
- [x] Exemples `public/samples` générés par `npm run samples` (valident sans erreur contre KoSIT).
- [x] SEO : metadata, canonical + hreflang (x-default = de), sitemap, robots, JSON-LD (Organization, WebSite, WebApplication, FAQPage, BreadcrumbList), image OG.
- [x] Tests : 193 unitaires (dont toute la testsuite KoSIT, parité UBL/CII), 12 E2E (desktop + mobile).

**Refonte design — étape 1**

- [x] Captures « avant » : `docs/screenshots/before/` (`node scripts/screenshots.mjs <dir>`).
- [x] `docs/design-audit.md`, `docs/design-direction.md`.
- [x] Socle mouvement : `src/lib/motion.ts` + `src/components/motion/*` (hero PDF→XML→tampon, blur-in, reveal, spotlight, marquee, compteurs, header au scroll, bascule de thème, compte à rebours 1.1.2027).
- [x] Maquettes `/design-preview/a` et `/b` (clair + sombre), captures `docs/screenshots/proposals/`.

**Refonte design — étape 2 (direction B)**

- [x] Tokens OKLCH clair/sombre + test de contraste AA automatique (31 paires), Inter (opsz) + JetBrains Mono.
- [x] Thème clair/sombre sans flash, mémorisé ; la facture reste claire en sombre.
- [x] Composants : boutons (press + reflet), Paper, Chip, Eyebrow, Skeleton, accordéon ARIA (FLIP), toasts sonner, header au scroll, menu mobile plein écran (Escape, focus), footer, barre de progression de lecture.
- [x] Home refaite (hero animé, marquee, bento avec mini-démos, compte à rebours, calendrier légal, 3 étapes, FAQ, CTA aurora) ; Validator/Generator marqués « In Kürze » (honnêteté).
- [x] Viewer refait : zone de dépôt « marching ants » + aimantation, skeleton + barre de progression, morphing vers la facture-papier, panneau latéral avec montant animé, barre d'actions flottante sur mobile, partage natif / toast.
- [x] Pages légales éditoriales, 404 animée « Diese Rechnung existiert nicht ».
- [x] `/design-system` interne. Maquettes A/B supprimées (captures conservées).
- [x] Captures après : `docs/screenshots/after/` ; Lighthouse mobile : home 94 (médiane), viewer 93, impressum 95, a11y 100 partout, CLS 0 (`docs/lighthouse/README.md`).
- [x] Tests : 224 unitaires, 18 E2E.
- Non fait (pas de page concernée encore) : pages codes d'erreur (Shiki, diff), guides (TOC collante), générateur — à construire directement dans ce design aux Sprints 2, 3 et 5. View Transitions API non utilisée (encore expérimentale dans Next 16.4).

**Chantier SEO & contenu (21/11/2026)**

- [x] Faits vérifiés avant rédaction : BMF FAQ (échéances, exceptions, Vorsteuer, § 26a UStG, archivage), seuils Kleinunternehmer 2025 (25 000 € / 100 000 €, BMF 18.03.2025), format Leitweg-ID (spec KoSIT 2.0.2 : 2–12 / 30 caractères, A=10…Z=35, modulo 97-10 recalculé), **aucun report de la Stufe 2027 voté** (DHZ 19.11.2026).
- [x] `docs/seo/keyword-map.csv` (80 mots-clés : 64 publiés, 16 planifiés ; 1 URL principale chacun), `docs/seo/serp-notes.md` (autocomplete + top 5 SERP), `docs/seo/gsc-weekly.md` (routine hebdo), `docs/launch.md`.
- [x] 38 URLs indexables / ~25 000 mots : 3 pages outils (`/xrechnung-oeffnen`, `/zugferd-oeffnen`, `/xrechnung-in-pdf-umwandeln`) avec le viewer intégré, hub `/ratgeber` + 7 guides, hub `/fehlercodes` + 20 pages (43 codes, texte officiel extrait de la config KoSIT 2026-08-31 via `npm run rules`), `/glossar` (DefinedTermSet), `/ueber-uns`.
- [x] Infra : `/og?title=` (image OG par page), fil d'Ariane + BreadcrumbList, « Verwandte Themen », sitemap piloté par les registres de contenu, pages DE-only sans hreflang `en`, 404 réel au premier appel pour les slugs inconnus (règle de réécriture + test de synchro), `npm run seo:audit` (0 problème), 35 E2E + 232 tests unitaires.
- Écart assumé : les guides font 550–1 250 mots (cible du brief : 1 500–3 000). Pas de remplissage : le pilier « Pflicht 2027 » est le plus long ; les autres seront étoffés avec les données Search Console.
- Reporté (pas de page creuse) : pages Validator/Generator (outils non construits), guides Handwerker/Freiberufler/Reverse-Charge/Gutschrift/Korrektur, comparatifs concurrents (faits non vérifiés), glossaire/guides en anglais.

### TODO: vérifier (non publié ou à confirmer avant relecture)

- `e rechnung mit adobe öffnen` : pas encore couvert (section à ajouter, comportement des lecteurs PDF).
- Citation « Beratungspraxis / Vorsteuer nicht beanstandet » **retirée** (source de seconde main, Grant Thornton) — ne pas republier sans source BMF.
- Guide Kleinunternehmer : « Hinweis auf Steuerbefreiung nötig » (§ 14 Abs. 4 Nr. 8 UStG) — formulé de façon générale, à faire confirmer.
- Guide « Ausnahmen » : ligne « Ärzte / steuerfreie Heilbehandlungen » repose sur BMF FAQ 4 (§ 4 Nr. 8–29) — à faire relire par un conseiller fiscal.
- Pages d'erreur : exemples XML illustratifs (non issus de la testsuite) ; la sémantique « fatal / warning / information » vient du fichier officiel, mais KoSIT peut dégrader certains codes selon le scénario (customLevel) — ne pas affirmer qu'un code est « toujours bloquant ».

### À faire relire par un germanophone natif (tous les textes allemands nouveaux)

`src/content/guides/*.tsx` (7 guides), `src/content/tools.tsx` (3 pages outils), `src/content/error-codes/pages.ts` (20 pages), `src/content/glossary.ts`, `src/app/[locale]/ueber-uns/page.tsx`, textes de `docs/launch.md`.

### Problèmes rencontrés

- Routage : boucle 307 en `next start` avec le proxy next-intl (bug Next 16 vercel/next.js#95528) → **proxy supprimé**, réécritures/redirections statiques générées depuis `routing.pathnames` (`src/i18n/url-rules.ts`). Bonus : pages servies sans middleware.
- `dynamicParams` interdit avec `cacheComponents` → locale toujours validée dans `src/i18n/request.ts`.
- `/design-system` prerendu en 404 : next-intl appelait `notFound()` faute de paramètre `[locale]` → retombe sur `de` si absent.
- `eslint-config-next` exige ESLint 9 ; le test de contraste lisait d'abord la ligne `@custom-variant` (corrigé + test de non-régression).
- Fixture officielle KoSIT 01.21a : USt-IdNr. différente entre UBL et CII (donnée source, pas un bug).

### TODO: vérifier

- Schematron ZUGFeRD (FeRD) : source et licence.
- PDF/A-3 du Factur-X généré (veraPDF, police embarquée) — Sprint 3.
- Vercel Analytics : événements personnalisés → plan Pro probablement requis ; usage commercial interdit sur Hobby.
- **Décision d'Omar (21/11/2026) : aucune donnée personnelle sur le site.** Impressum/Datenschutz = « Toumaï Digital Solutions, Marokko » + `kontakt@erechnungslupe.de`. Risque juridique assumé et signalé : incomplet au sens du § 5 DDG (pas de nom de personne responsable ni d'adresse) et pas de représentant UE (art. 27 RGPD). Options légales documentées : société + adresse de domiciliation, ou partenaire allemand.

### Prochaine étape

1. Omar : données Impressum + représentant UE → retirer les placeholders, puis `NEXT_PUBLIC_ALLOW_INDEXING=true`, redéployer, soumettre le sitemap.
2. Redéployer en production (nouvelles pages) puis re-soumettre le sitemap (38 URLs) dans Search Console ; demander l'indexation de `/` et `/xrechnung-oeffnen`.
3. Sprint 2 — Validator (pipeline de règles KoSIT → SEF, worker Saxon-JS, rapport animé) dans le design system.
