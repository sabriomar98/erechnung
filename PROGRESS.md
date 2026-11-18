# PROGRESS — journal de bord

## Sprint en cours : Sprint 0 — Fondations

Statut : spike terminé, **en attente de validation du plan par Omar** avant la suite.

### Fait (2026-11-18)

- [x] Versions vérifiées (`npm view`), install complète sans conflit, build/lint/typecheck verts (Next 16.4.6, TS 6.0.3).
- [x] Spike validation : XSD + Schematron KoSIT dans le navigateur (Web Worker) — parité 86/86 avec KoSIT 1.6.3.
- [x] Spike génération XRechnung CII/UBL + Factur-X EN16931 (`@e-invoice-eu/core`), tous validés sans erreur.
- [x] Spike extraction XML d'un PDF ZUGFeRD (pdf-lib) + parsing normalisé UBL/CII.
- [x] Analyse concurrence → `CLAUDE.md` § Différenciation.
- [x] Disponibilité de domaines `.de` (whois DENIC, instantané du 2026-11-18).

### Reste à faire (Sprint 0, après validation)

- [ ] Prettier, Husky + lint-staged, Vitest, Playwright, CI GitHub Actions.
- [ ] next-intl (de/en), layout, design system, header/footer, pages légales vides.
- [ ] Pipeline de build des règles : téléchargement épinglé KoSIT → SEF + JSON des scénarios + vendor Saxon-JS.
- [ ] Repo GitHub, projet Vercel (`fra1`), intégration Neon (Frankfurt), premier déploiement preview.

### Problèmes rencontrés

- `prisma@latest` pointe vers une RC → Drizzle retenu.
- TypeScript 7 incompatible avec typescript-eslint → TS 6.0.3.
- Saxon-JS navigateur ne tourne pas en worker sans DOM → polyfill `@xmldom/xmldom` (résolu).
- KoSIT applique des `customLevel` par scénario → à reproduire depuis `scenarios.xml` (sinon faux « ungültig »).

### TODO: vérifier

- Schematron spécifiques ZUGFeRD (profils MINIMUM, BASIC WL, BASIC, EXTENDED) : source FeRD et licence à confirmer avant de les embarquer.
- Conformité PDF/A-3 réelle du Factur-X généré (contrôle veraPDF au Sprint 3 ; polices à embarquer).
- Vercel Analytics : événements personnalisés et usage commercial → plan Pro requis (à confirmer sur le compte).

### Prochaine étape

Réponses aux questions (marque/domaine, Impressum, GitHub, Vercel/Neon, plan Vercel), puis fin du Sprint 0 et Sprint 1.
