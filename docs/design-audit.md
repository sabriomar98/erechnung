# Audit design — état au 18/11/2026 (avant refonte)

Captures : `docs/screenshots/before/*-{390,1440}.png` (home, home-en, viewer, viewer-result, impressum, datenschutz, 404).
Méthode : `node scripts/screenshots.mjs docs/screenshots/before` sur build de production, `reducedMotion: reduce`.
Note : aucune skill `frontend-design` n'est installée dans cette session ; audit et directions faits sans.

## Ce qui fait « débutant »

### Typographie

- Une seule échelle Tailwind par défaut (`text-3xl/5xl`), pas d'échelle fluide : le H1 passe brutalement de 30 à 48 px.
- Titres sans tracking négatif ni contraste de graisse : H1, H2 et titres de cartes se ressemblent.
- Texte courant sans largeur de lecture maîtrisée sur la home (lignes de ~95 caractères à 1440 px).
- Aucune utilisation de la mono (Geist Mono chargée pour rien) alors que le sujet est XML/codes d'erreur.

### Couleur et matière

- Bloc hero en aplat bleu plein, coupé net : effet « bandeau de template ».
- Fond quasi blanc uniforme ; aucune profondeur (pas de grille, pas de lumière, pas de grain).
- Accent vert utilisé seulement sur 3 icônes : pas de couleur signature.
- Pas de thème sombre.

### Composition

- Hero sans visuel : rien ne montre le produit (une facture, un XML, un tampon).
- 3 cartes blanches identiques bordure + rayon : le « card trio » générique par excellence.
- Section « Was gilt wann » = texte brut avec un trait gauche ; la date-clé (1.1.2027) n'est pas mise en scène.
- Footer à 3 colonnes très creux, disclaimer collé en bas sans respiration.
- 404 vide (titre + lien) : 60 % d'écran blanc.

### Header (mobile surtout)

- À 390 px, le logo et « E-Rechnung Viewer » passent sur 2–3 lignes (capture `viewer-390`) : pas de menu mobile.
- Header plat, pas d'état au scroll.

### Viewer

- Zone de dépôt correcte mais statique : pas de réaction au survol de fichier au-delà d'un changement de fond.
- Bloc « Beispiele » en gris : liens de téléchargement en texte souligné tassé.
- Résultat : barre d'actions qui casse sur 2 lignes, facture en carte blanche sans effet « papier ».
- FAQ en `<details>` natifs avec triangles du navigateur.

### Mouvement

- Zéro animation, zéro transition d'état (idle → lecture → résultat est un saut).
- Aucun feedback de pression sur les boutons, liens sans soulignement animé.

### Ce qui est déjà bon (à garder)

- Contrastes AA, focus visible, lien d'évitement, structure sémantique, pages statiques (LCP rapide).
- Message de confidentialité présent, sources BMF citées.
