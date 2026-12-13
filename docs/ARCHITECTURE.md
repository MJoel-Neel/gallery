# Architecture technique

## Vue d'ensemble

Gallery est une application web statique organisée autour de trois technologies natives :

- **HTML5** définit le contenu et la structure sémantique.
- **CSS3** gère la présentation, la grille responsive, les états interactifs et la visionneuse.
- **JavaScript** gère les filtres, la recherche et la navigation dans la visionneuse.

Il n'y a ni framework, ni backend, ni base de données, ni étape de compilation.

## Arborescence

```text
gallery/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── gallery.js
├── assets/
│   ├── favicon.svg
│   └── images/
│       └── optimized/       # Dérivés WebP
├── galleryModele2/          # JPEG originaux
├── docs/
│   ├── GUIDE_UTILISATION.md
│   ├── DESCRIPTION_PROJET.md
│   └── ARCHITECTURE.md
├── robots.txt
├── .gitignore
└── README.md
```

## Responsabilités des fichiers

### `index.html`

Contient les métadonnées SEO, l'en-tête, l'introduction, les contrôles de filtre et de recherche, les cartes photographiques, le pied de page et la structure de la boîte de dialogue.

Chaque carte contient :
- `data-index` : position de la photographie dans le contenu ;
- `data-full` : chemin vers le JPEG original utilisé par la visionneuse ;
- `data-category` : identifiant de catégorie ;
- `data-search` : mots-clés utilisés par la recherche ;
- une image WebP optimisée et son texte alternatif ;
- un titre et un libellé de catégorie.

### `css/style.css`

Contient les variables de thème, les styles de structure, la grille CSS, les états de survol, les styles de la visionneuse et les points de rupture responsive. Une règle `prefers-reduced-motion` réduit les animations lorsque le visiteur le demande dans son système.

### `js/gallery.js`

Le script est chargé avec `defer`. Il :
1. récupère les cartes et contrôles de la page ;
2. applique le filtre de catégorie et le texte de recherche ;
3. met à jour le nombre de résultats et l'état vide ;
4. ouvre la boîte de dialogue sur la carte sélectionnée ;
5. utilise le JPEG original correspondant dans la visionneuse ;
6. gère la navigation précédente / suivante, Échap et le retour du focus.

Les données des photographies restent dans le HTML afin que le contenu soit présent sans génération dynamique de toutes les cartes.

## Cheminement des images

- Les originaux JPEG sont stockés dans `galleryModele2/`.
- Les versions WebP utilisées dans la grille sont stockées dans `assets/images/optimized/`.
- La visionneuse associe le chemin WebP à son JPEG original correspondant.

Les noms numériques doivent rester cohérents entre les deux dossiers.

## Accessibilité

- Le document est déclaré en français.
- Les images ont des textes alternatifs descriptifs.
- Les filtres exposent leur état avec `aria-pressed`.
- Les résultats de recherche sont annoncés avec `aria-live`.
- Un lien d'évitement permet d'accéder directement à la galerie.
- La visionneuse utilise le dialogue natif et des libellés accessibles.
- Les interactions principales sont accessibles au clavier.

## SEO et déploiement

Les métadonnées de base, Open Graph, la langue du document, le titre et la favicon sont définis dans `index.html`. `robots.txt` autorise l'exploration. Une image Open Graph absolue et une URL canonique pourront être renseignées lorsque l'adresse publique définitive du site sera connue.

Le site peut être déployé sur un hébergement statique. Aucun secret ni paramètre serveur n'est requis. Une URL publique définitive pourra être ajoutée ultérieurement aux métadonnées Open Graph si l'hébergement le nécessite.
