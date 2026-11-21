@AGENTS.md

# E-Rechnung Toolkit — référence projet

Outils gratuits E-Rechnung (voir / valider / créer) pour le marché allemand. Éditeur : Toumaï Digital Solutions.
Langue de travail : français. Code, identifiants, commits techniques : anglais. Contenu du site : allemand (principal) + anglais.
Lire `PROGRESS.md` au début de chaque session.

## Statut

Sprint 1 (Viewer) en ligne en preview. Refonte design « Papier & Siegel » appliquée (home, viewer, légal, 404, header/footer/menu). Prochaine étape : Sprint 2 (Validator). Voir `PROGRESS.md`.

## Stack (versions vérifiées le 2026-11-18 avec `npm view`, épinglées en exact)

| Domaine            | Choix                                                                                       | Version   | Note                                                                                                                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework          | Next.js App Router, RSC, `cacheComponents`                                                  | 16.4.6    | Lire `node_modules/next/dist/docs/` avant d'écrire du code (AGENTS.md)                                                                                                               |
| React              | react / react-dom                                                                           | 19.3.1    |                                                                                                                                                                                      |
| TypeScript         | strict                                                                                      | **6.0.3** | TS 7.0.2 est `latest` mais typescript-eslint 8.73 exige `<6.1.0`                                                                                                                     |
| CSS                | Tailwind via `@tailwindcss/turbopack`                                                       | 4.3.5     | Config par défaut de create-next-app 16.4 (pas de PostCSS)                                                                                                                           |
| UI                 | shadcn/ui (CLI 4.23.0), lucide-react 1.75.0                                                 |           |                                                                                                                                                                                      |
| i18n               | next-intl                                                                                   | 4.15.1    |                                                                                                                                                                                      |
| DB                 | Neon Postgres (Vercel Marketplace, Frankfurt) + `@neondatabase/serverless` 1.2.1            |           |                                                                                                                                                                                      |
| ORM                | **Drizzle** orm 0.45.4 / kit 0.31.11                                                        |           | `prisma@latest` = 8.0.0-rc (pas stable) ; Drizzle : pas de moteur binaire, client léger pour fonctions serverless, adaptateur Better Auth natif, migrations SQL versionnées lisibles |
| Auth (Sprint 4)    | better-auth                                                                                 | 1.7.25    | magic link (Resend) + Google                                                                                                                                                         |
| E-mail             | resend                                                                                      | 6.38.1    |                                                                                                                                                                                      |
| E-facture          | @e-invoice-eu/core                                                                          | 3.4.4     | Licence WTFPL                                                                                                                                                                        |
| Schematron         | Saxon-JS 2.7 (runtime navigateur `SaxonJS2.rt.js`) + xslt3 2.7.0 (build)                    |           | Licence Saxonica 1.0 (voir Licences)                                                                                                                                                 |
| XSD                | xmllint-wasm (libxml2 WASM)                                                                 | 5.3.0     | MIT                                                                                                                                                                                  |
| DOM en worker      | @xmldom/xmldom                                                                              | 0.9.12    | MIT — nécessaire pour Saxon-JS en Web Worker                                                                                                                                         |
| PDF                | pdf-lib                                                                                     | 1.17.1    | MIT                                                                                                                                                                                  |
| XML parse          | fast-xml-parser                                                                             | 5.12.1    | MIT, `processEntities:false`                                                                                                                                                         |
| Validation données | zod                                                                                         | 4.6.7     |                                                                                                                                                                                      |
| Tests              | vitest 5.1.1, @playwright/test 1.65.1                                                       |           |                                                                                                                                                                                      |
| Qualité            | eslint 10.15.0, eslint-config-next 16.4.6, prettier 3.10.1, husky 9.1.7, lint-staged 17.6.1 |           |                                                                                                                                                                                      |
| Mesure             | @vercel/analytics 2.0.1, @vercel/speed-insights 2.1.0                                       |           |                                                                                                                                                                                      |

`npm install` complet : 0 conflit de peer deps ; `next build`, `eslint`, `tsc --noEmit` verts.
npm 11 bloque les scripts d'install non approuvés : `esbuild` approuvé (`npm install-scripts approve esbuild`).

## Décisions (Sprint 0 spike — voir `spikes/README.md`)

1. **Validation 100 % navigateur, dans un Web Worker** — pas de repli serveur nécessaire.
   - XSD : xmllint-wasm. Schematron : XSL officiels KoSIT compilés en SEF au build (`xslt3 -export -nogo -relocate:on`), exécutés par Saxon-JS.
   - Parité prouvée : **86/86** fichiers de `xrechnung-testsuite` → mêmes codes de règles et mêmes niveaux que KoSIT Validator 1.6.3.
   - Il FAUT reproduire la logique `scenarios.xml` de KoSIT : sélection du scénario par `CustomizationID` (standard / extension / CVD, UBL Invoice / CreditNote / CII) **et** les `customLevel` (ex. `BR-CL-10`, `BR-CO-16`, `UBL-CR-646` déclassés en information selon le scénario). Générer un JSON à partir de `scenarios.xml` au build ; ne jamais coder les niveaux à la main.
   - Coût (gzip, chargé uniquement sur la page Validator) : Saxon runtime 167 Ko + SEF EN16931 235–245 Ko + SEF XRechnung 60–66 Ko + wasm 273 Ko + polyfill xmldom. Temps : ~200–450 ms Node, ~600 ms navigateur (fetch inclus).
   - Piège : le runtime navigateur Saxon-JS exige le DOM (`Node is not defined` en worker) → polyfill `@xmldom/xmldom` chargé avant `SaxonJS2.rt.js` dans le worker. Le paquet npm `saxon-js` est la build Node (fs, axios) : ne pas l'importer côté client.
   - SaxonJS 3 (`saxonjs-he`) est en beta → rester sur 2.7.
2. **Génération** : `@e-invoice-eu/core` produit XRechnung CII/UBL et Factur-X (EN16931 validé sans erreur). Le PDF visuel du Factur-X est dessiné par nous (pdf-lib) puis passé en option `pdf` (pas de LibreOffice dans le navigateur).
   - Piège : ne pas fournir `cbc:CustomizationID` dans les données — la lib le fixe selon le format ; sinon un « XRECHNUNG-CII » sort avec le profil EN16931 brut.
3. **Lecture ZUGFeRD** : extraction du XML via l'arbre `Names/EmbeddedFiles` avec pdf-lib (+ fallback `/AF` à ajouter). OK.
4. **Parsing** : fast-xml-parser, `removeNSPrefix`, `processEntities:false` (pas d'XXE : la lib ne résout jamais d'entités externes). Un modèle normalisé unique (champs BT-xx EN 16931) alimente viewer, rapport et générateur.

## Licences des contenus embarqués

| Élément                                                                            | Licence                            | Conséquence                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| KoSIT validator-configuration-xrechnung, xrechnung-schematron, xrechnung-testsuite | Apache-2.0                         | Redistribution OK avec NOTICE + attribution                                                                                                                                                            |
| CEN EN16931 Schematron (ConnectingEurope)                                          | EUPL-1.2                           | Redistribution OK ; mentionner la source et la licence, lien vers le code source                                                                                                                       |
| Saxon-JS 2.7                                                                       | Saxonica Public License 1.0        | Redistribution binaire non modifiée autorisée **dans une application**, avec mention du copyright + disclaimer ; pas de reverse-engineering. Servir le fichier depuis notre domaine, page « Lizenzen » |
| @e-invoice-eu/core                                                                 | WTFPL                              | Libre                                                                                                                                                                                                  |
| UBL 2.1 XSD (OASIS), CII D16B XSD (UN/CEFACT)                                      | licences OASIS / UNECE permissives | Attribution                                                                                                                                                                                            |

## Routage i18n (important)

- **Pas de `proxy.ts`** : bug Next 16 en auto-hébergé (boucle 307, vercel/next.js#95528). Les URLs localisées sont des `rewrites`/`redirects` statiques générées par `src/i18n/url-rules.ts` depuis `routing.pathnames`. Ajouter une page = ajouter son entrée dans `pathnames` (+ test `url-rules.test.ts`).
- Routes internes hors `[locale]` (`/design-preview`, `/design-system`) : à exclure dans `internalRoots`.
- `dynamicParams` interdit (incompatible `cacheComponents`) : la locale est validée dans `src/i18n/request.ts`.
- Indexation opt-in : `NEXT_PUBLIC_ALLOW_INDEXING=true` en production uniquement (sinon meta `noindex` + en-tête `X-Robots-Tag`). **Ne jamais bloquer par `robots.txt`** : Google ne verrait pas le `noindex` (« indexée malgré le blocage »).

## Design & mouvement (règles pour toutes les pages)

- Direction retenue : **B « Papier & Siegel »** (`docs/design-direction.md`). Référence vivante : `/design-system` (interne, noindex).
- Tokens : `src/app/globals.css` (OKLCH, clair `:root` / sombre `[data-theme="dark"]`, échelle fluide `text-display|h1|h2|h3|lead`, utilitaires `paper`, `glass`, `bg-dots`, `aurora`, `grain`, `press`, `sheen`, `link-underline`). Contraste AA vérifié par `src/styles/contrast.test.ts` : toute nouvelle couleur de texte doit y être ajoutée.
- Composants : `components/ui/button` (variants), `components/ds/*` (Eyebrow, SectionHeader, Paper, Chip, Skeleton, Container, Accordion, Toaster), `components/motion/*`. Ne pas réintroduire de cartes shadcn génériques.
- Thème : `ThemeScript` (avant peinture, pas de flash) + `ThemeProvider` ; choix mémorisé en localStorage (`theme`). Une facture reste toujours claire (`data-theme="light"` sur l'élément).
- Mouvement : valeurs uniquement dans `src/lib/motion.ts` (miroir CSS `--ease-out-expo` etc.). `MotionProvider` charge `domMax` en asynchrone ; utiliser `m.*` (LazyMotion strict). `reducedMotion="user"`.
- Animer seulement `transform`/`opacity` (`filter: blur` réservé à l'entrée des titres ; `pathLength` SVG toléré pour les jauges). Boucles en pause hors écran. Les reveals dans une liste : `RevealItem as="li"`.
- Lenis : chargé après idle, uniquement souris/trackpad, jamais avec reduced motion. Pas de GSAP (licence propriétaire).
- Routes internes hors `[locale]` : `request.ts` retombe sur `de` (sinon 404 au prerender) ; les ajouter à `internalRoots` dans `url-rules.ts`.
- Captures : `node scripts/screenshots.mjs docs/screenshots/<dir>` (serveur prod :3100, clair 390/1440 + sombre 1440). Lighthouse : voir `docs/lighthouse/README.md` (Chrome de Playwright via `CHROME_PATH`).

## SEO & Content Rules (obligatoires pour toute page)

- **Un mot-clé principal par URL**, déclaré dans `docs/seo/keyword-map.csv` avant d'écrire. Jamais deux pages sur la même requête.
- Mot-clé principal dans : `<title>` (≤ 60 car., en tête), H1, URL courte, meta description (≤ 155 car., avec appel à l'action), 100 premiers mots.
- **Pas de page creuse** : un outil non construit n'a pas de page ; un code d'erreur sans contenu rédigé n'a pas de page (il reste listé sur le hub avec le texte officiel).
- Pages outils : l'outil en haut, puis 800–1 500 mots (étapes, tableau des formats, erreurs fréquentes, FAQ 6–10, « Verwandte Themen »).
- Guides (`src/content/guides/*`) : 1 500–3 000 mots ; réponse directe dans les 2 premières phrases ; « Das Wichtigste in Kürze » ; table des matières ; H2 = questions réelles ; tableau(x) ; FAQ ; CTA vers l'outil ; sources officielles liées ; date « Stand » + `updated`.
- Codes d'erreur (`src/content/error-codes/*`) : message **officiel copié depuis `rules.generated.json`** (jamais de mémoire ; régénérer avec `npm run rules`), explication, cause, correction, XML fautif/corrigé, BT concernés, codes liés, lien vers le viewer/validateur. Codes trop minces → page de groupe.
- Faits juridiques : uniquement avec source (BMF FAQ, UStG/UStDV, KoSIT, FeRD). Sinon `TODO: vérifier` dans `PROGRESS.md` et **non publié**.
- JSON-LD via `components/site/json-ld.tsx` : `BreadcrumbList` partout, `Article` (datePublished/dateModified) pour guides et codes, `FAQPage` si FAQ, `WebApplication` pour outils, `DefinedTermSet` pour le glossaire.
- Maillage : chaque page a un fil d'Ariane visible et une section « Verwandte Themen » (3–5 liens, ancres descriptives, jamais « hier klicken »). Toute page à ≤ 3 clics de l'accueil via les hubs `/ratgeber`, `/fehlercodes`, `/glossar`.
- Pages de contenu = allemand uniquement pour l'instant : listées dans `DE_ONLY_PREFIXES` (routing.ts) → pas de hreflang `en`, `/en/...` renvoie 404, le sélecteur de langue mène à `/en`.
- Nouvelle page = ajout au sitemap (registre de contenu), image OG par page (`/og?title=`), pas d'URL modifiée sans redirection 301/308.
- Texte : « Sie », phrases courtes, paragraphes de 2–4 lignes. Tout nouveau texte allemand est listé pour relecture par un natif dans `PROGRESS.md`.

## Contenu SEO — structure

- Registres : `src/content/guides/` (+ `index.ts`), `src/content/error-codes/pages.ts`, `src/content/tools.tsx`, `src/content/glossary.ts`. Ajouter une entrée suffit pour le sitemap ; **ajouter aussi le slug dans `src/content/slugs.ts`** (réécriture 404 des slugs inconnus) — `slugs.test.ts` échoue sinon.
- Règles officielles : `npm run rules` régénère `error-codes/rules.generated.json` depuis la config KoSIT épinglée (SHA-256 vérifié). Un `codes: [...]` d'une page doit exister dans ce JSON ; un code n'apparaît que sur une seule page.
- Liens internes dans le contenu : `next/link` (pas de `<a href="/…">`, règle lint) ; contenu DE-only → pas de préfixe de langue.
- Contrôles : `npm run seo:audit [baseUrl]` (title ≤ 60, description ≤ 155, 1 H1, JSON-LD valide, mots minimum) avant tout déploiement de contenu.

## Conventions

- Commits : `feat(module): description en français` (`fix`, `chore`, `docs`, `test`, `refactor`).
- Aucun secret dans Git : `.env.local` (ignoré) + variables Vercel.
- Traitement de fichiers utilisateur : uniquement dans le navigateur, dans un Web Worker, limite de taille, jamais d'upload.
- Libs lourdes (Saxon, WASM, pdf-lib, e-invoice-eu) : `import()` dynamique / worker, uniquement sur la page outil.

## Commandes

- `npm run dev` (dev), `npm run build`, `npm run lint`, `npm run typecheck`, `npm test` (Vitest), `npm run e2e` (Playwright, lance `next start` sur :3100), `npm run samples` (régénère `public/samples`), `vercel deploy` (preview).

## Différenciation (analyse concurrence 2026-11-18)

- **Officiels gratuits** : ELSTER « E-Rechnung ansehen » (viewer de l'administration fiscale), `erechnungsvalidator.service-bw.de` (validateur KoSIT du Land BW). Crédibles mais UX administrative, pas d'explication des erreurs, pas de création.
- **Éditeurs SaaS** (sevdesk, papierkram, orgamax, b2brouter, kostenlose-erechnung.de) : viewers/créateurs gratuits servant d'aimant à inscription ; upload serveur ; message d'erreur brut.
- **Sites SEO de niche** déjà positionnés sur les codes d'erreur : `zugferd-validator.de/fehlercodes/br-de-15`, `ekokoro.de/e-rechnung-pruefen/fehler/br-de-15/`, `erechnung-tool.de/xrechnung-fehler/br-de-15`, rechnex.de, solytics.de. → **la bibliothèque de codes n'est plus un océan bleu** : il faut être meilleur (couverture complète de toutes les règles KoSIT/EN16931 de la version en vigueur, XML fautif/corrigé UBL **et** CII, lien direct « testez votre fichier », mise à jour automatique à chaque release KoSIT).
- Nos atouts : validation identique à KoSIT mais 100 % locale (argument DSGVO fort face aux SaaS), explication en allemand simple + localisation de l'erreur dans le rendu visuel de la facture, viewer + validateur + générateur dans un seul flux, sans inscription.
