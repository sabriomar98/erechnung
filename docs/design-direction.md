# Direction artistique

> **Choix d'Omar (18/11/2026) : Direction B « Papier & Siegel ».** Elle devient le design system du site (tokens dans `src/app/globals.css`). La section A reste pour mémoire.

## Propositions initiales

Maquettes codées : `/design-preview/a` et `/design-preview/b` (noindex, layout racine séparé, bascule clair/sombre en haut à droite).
Captures : `docs/screenshots/proposals/{a,b}-{light,dark}-{390,1440}.png`.
Les deux partagent le même socle de mouvement (`src/lib/motion.ts`, `src/components/motion/*`) : seul le « skin » change.

Positionnement commun : **« Präzision & Vertrauen »** — un outil fiscal allemand fini comme un SaaS de premier plan.

---

## A — « Präzisionsinstrument »

**Moodboard** : Linear, Vercel, Raycast. Plan technique, instrument de mesure, salle de contrôle calme. Grille fine 56 px qui s'efface vers le bas, halo aurora indigo/menthe, étiquettes en mono (`BT-1`, `01`, `EN 16931`), coins vifs (12 px), bordures 1 px semi-transparentes plutôt que des ombres.

| Rôle                                  | Clair                                            | Sombre                   |
| ------------------------------------- | ------------------------------------------------ | ------------------------ |
| Fond                                  | `oklch(0.985 0.004 265)`                         | `oklch(0.155 0.016 268)` |
| Texte                                 | `oklch(0.21 0.025 268)` encre                    | `oklch(0.965 0.005 268)` |
| Marque — Tintenindigo                 | `oklch(0.43 0.18 270)`                           | `oklch(0.74 0.14 272)`   |
| Accent signature — Signalminze (rare) | `oklch(0.6 0.13 165)`                            | `oklch(0.84 0.15 165)`   |
| gültig / Warnung / Fehler             | `0.55 0.14 155` / `0.62 0.14 70` / `0.55 0.2 25` | idem éclaircis           |

**Typo** : Geist (display, tracking −0.045em, échelle `clamp`) + Geist Mono (labels, codes, compteurs). Licence OFL, déjà servie via `next/font` (auto-hébergée).
**Mouvement** : précis et rapide — springs `snappy`, entrées courtes, flou → net sur les titres ; la mono « tape » le XML.
**Forces** : fait immédiatement « produit tech sérieux » ; la mono sert naturellement les pages codes d'erreur et les extraits XML ; le mode sombre est spectaculaire.
**Risque** : un peu froid pour les artisans et Kleinunternehmer ; proche visuellement d'autres SaaS dev.

## B — « Papier & Siegel »

**Moodboard** : Stripe Press, Resend, papeterie allemande haut de gamme. Papier chaud, trame de points + grain, feuilles posées avec ombres douces multicouches, laiton pour le tampon et les accents, coins arrondis (22 px), CTA en pilule, hero centré éditorial.

| Rôle                              | Clair                                             | Sombre (« Nachtblau ») |
| --------------------------------- | ------------------------------------------------- | ---------------------- |
| Fond papier                       | `oklch(0.975 0.009 85)`                           | `oklch(0.18 0.03 255)` |
| Texte                             | `oklch(0.23 0.035 252)`                           | `oklch(0.95 0.012 85)` |
| Marque — Preußischblau            | `oklch(0.36 0.09 252)`                            | `oklch(0.82 0.08 245)` |
| Accent signature — Messing (rare) | `oklch(0.6 0.12 70)`                              | `oklch(0.82 0.12 80)`  |
| gültig / Warnung / Fehler         | `0.52 0.12 150` / `0.62 0.13 65` / `0.53 0.18 28` | idem éclaircis         |

**Typo** : Inter (axe `opsz` → coupes display aux grandes tailles, tracking −0.05em) + JetBrains Mono. Licences OFL, `next/font`.
**Mouvement** : plus doux — springs `gentle`, la facture « se pose » comme une feuille, le tampon tombe avec rebond (`bouncy`).
**Forces** : chaleureux, rassurant, « amtlich aber freundlich » ; parle mieux aux non-techniciens ; se démarque des concurrents SaaS.
**Risque** : le grain/papier demande de la retenue pour ne pas faire « rétro » ; un peu moins naturel pour les pages très techniques (codes d'erreur).

---

## Ma recommandation

**A comme base, avec deux emprunts à B** : la feuille de facture « posée » (ombre + légère rotation) et le tampon en laiton/menthe dans le viewer. La cible cherche d'abord à être rassurée par la précision (validation identique à KoSIT), et A sert mieux la future bibliothèque de codes d'erreur, qui est notre principal levier SEO.

## Principes communs (s'appliqueront quelle que soit la direction)

- Tokens uniquement : couleurs OKLCH dans CSS, mouvement dans `src/lib/motion.ts` (durées `fast/base/slow/story`, courbes `outExpo/inOutQuart`, springs `snappy/gentle/bouncy`, distances `xs…lg`).
- Animations : `transform`/`opacity` (et `filter: blur` seulement sur l'entrée des titres) ; `prefers-reduced-motion` → valeurs finales immédiates (MotionConfig `reducedMotion="user"` + CSS) ; animations en boucle mises en pause hors écran (`useInView`).
- `motion` chargé via `LazyMotion` + `domAnimation` ; composants animés = îlots client, le reste en Server Components.
- GSAP écarté (licence propriétaire « standard no-charge ») ; Lenis à évaluer seulement si le gain est visible (risque INP/accessibilité).
- Les textes des maquettes sont en dur ; ils passeront dans `messages/*.json` lors de l'application.
