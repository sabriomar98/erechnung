# Lighthouse mobile — après refonte (18/11/2026)

Build de production local, émulation mobile Lighthouse 13.6. SEO = 66 uniquement à cause de `is-crawlable` (indexation volontairement désactivée tant que l’Impressum n’est pas complet). Best practices 96 : script Vercel Analytics absent hors Vercel (normal en local).

| Page      | Perf | A11y | BP  | SEO | LCP   | CLS | TBT    |
| --------- | ---- | ---- | --- | --- | ----- | --- | ------ |
| home      | 88   | 100  | 96  | 66  | 1.0 s | 0   | 470 ms |
| viewer    | 93   | 100  | 96  | 66  | 0.8 s | 0   | 330 ms |
| impressum | 95   | 100  | 96  | 66  | 0.8 s | 0   | 270 ms |

Home : 3 runs supplémentaires → performance 94 / 92 / 94 (médiane 94), TBT 290–340 ms. Le gros du TBT est le runtime React/Next (~72 Ko gz), incompressible.
