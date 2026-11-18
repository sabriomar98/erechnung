# PROGRESS — journal de bord

## Sprint en cours : refonte design (avant Sprint 2)

Statut : **audit + 2 directions livrés, en attente du choix d'Omar (A ou B)**.

### Déploiements

- Projet Vercel `erechnung` (scope perso `sabriomar2021-gmailcoms-projects`), région fonctions `fra1` (`vercel.json`).
- Production : https://erechnung-three.vercel.app — ⚠️ encore le build du 1ᵉʳ déploiement (indexation autorisée). Le redéploiement prod avec indexation bloquée attend l'accord d'Omar.
- Dernière preview (protégée par Vercel Auth) : https://erechnung-dqrg19uxu-sabriomar2021-gmailcoms-projects.vercel.app — maquettes sur `/design-preview/a` et `/design-preview/b`.
- GitHub : pas encore de dépôt distant (`gh` absent) → CI GitHub Actions écrite mais jamais exécutée.
- Neon : pas encore intégré (nécessaire au Sprint 4 seulement).

### Fait

**Sprint 0 (2026-11-18)**

- [x] Versions vérifiées, install sans conflit (ESLint 9.39.5 : eslint-config-next n'accepte pas encore ESLint 10 ; TS 6.0.3).
- [x] Spikes : validation navigateur (parité KoSIT 86/86), génération, extraction PDF, parsing.
- [x] Outillage : Prettier, Husky + lint-staged, Vitest, Playwright, CI (`.github/workflows/ci.yml`).
- [x] i18n de/en (allemand sans préfixe, slugs anglais), layout, pages légales (placeholders `TODO-IMPRESSUM`).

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

### Problèmes rencontrés

- Routage : boucle 307 en `next start` avec le proxy next-intl (bug Next 16 vercel/next.js#95528) → **proxy supprimé**, réécritures/redirections statiques générées depuis `routing.pathnames` (`src/i18n/url-rules.ts`). Bonus : pages servies sans middleware.
- `dynamicParams` interdit avec `cacheComponents` → locale toujours validée dans `src/i18n/request.ts`.
- Fixture officielle KoSIT 01.21a : USt-IdNr. différente entre UBL et CII (donnée source, pas un bug).

### TODO: vérifier

- Schematron ZUGFeRD (FeRD) : source et licence.
- PDF/A-3 du Factur-X généré (veraPDF, police embarquée) — Sprint 3.
- Vercel Analytics : événements personnalisés → plan Pro probablement requis ; usage commercial interdit sur Hobby.
- Datenschutzerklärung : représentant UE (art. 27 RGPD) nécessaire car l'exploitant est hors UE.

### Prochaine étape

1. Omar choisit la direction A ou B (ou un mix).
2. Design system complet (tokens, composants, page `/design-system`), puis refonte page par page avec captures avant/après + Lighthouse.
3. Puis Sprint 2 (Validator) sur le nouveau design.
