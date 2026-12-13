# Gallery

Gallery est une galerie photographique statique qui présente une sélection de 12 images autour de l'architecture, des paysages et du voyage.

Le projet utilise uniquement **HTML, CSS et JavaScript natifs**. Il ne nécessite ni serveur applicatif, ni base de données, ni installation de dépendances.

## Fonctionnalités

- Grille photographique responsive avec CSS Grid.
- Filtrage par catégorie : architecture, paysages et voyages.
- Recherche par mots-clés.
- Visionneuse plein écran avec navigation précédente / suivante.
- Navigation au clavier : flèches directionnelles et touche Échap.
- Chargement différé des images.
- Images WebP optimisées, avec conservation des originaux JPEG.
- Métadonnées SEO et favicon SVG.
- Interface adaptée aux préférences de réduction des animations.

## Lancer le projet

### Méthode simple

Ouvrir `index.html` dans un navigateur récent.

### Avec un serveur local

Depuis le dossier du projet, exécuter :

```bash
python3 -m http.server 8000
```

Puis ouvrir [http://localhost:8000](http://localhost:8000).

Un serveur HTTP local est recommandé pour reproduire un hébergement web classique.

## Structure

```text
gallery/
├── index.html
├── css/style.css
├── js/gallery.js
├── assets/
│   ├── favicon.svg
│   └── images/optimized/
├── galleryModele2/       # Photographies JPEG originales
├── docs/
├── robots.txt
└── .gitignore
```

## Personnaliser la galerie

Les cartes, leurs titres, descriptions, catégories et mots-clés sont définis dans `index.html`. Pour ajouter une photographie :

1. Ajouter le fichier original dans `galleryModele2/`.
2. Créer sa version WebP dans `assets/images/optimized/`.
3. Ajouter une carte dans `#photo-grid` en respectant les attributs `data-index`, `data-category` et `data-search`.
4. Renseigner un texte alternatif descriptif et les dimensions intrinsèques de l'image.
5. Mettre à jour le nombre de photographies affiché dans l'introduction et le filtre « Tout voir ».

Les catégories prises en charge par défaut sont `architecture`, `landscape` et `travel`. Leurs libellés sont définis dans `js/gallery.js`.

## Documentation

- [Guide d'utilisation](docs/GUIDE_UTILISATION.md)
- [Description du projet](docs/DESCRIPTION_PROJET.md)
- [Architecture technique](docs/ARCHITECTURE.md)

## Dépendances

Aucune dépendance externe ou commande de compilation n'est nécessaire. Les polices utilisent les polices système afin de ne pas dépendre d'un service tiers.

## Déploiement

Le dossier peut être publié sur un hébergement statique (par exemple Vercel, GitHub Pages ou un serveur web classique). Conserver les chemins relatifs des ressources lors du déploiement.

## Licence et photographies

Les photographies originales sont conservées dans `galleryModele2/`. Vérifier les droits d'utilisation et de redistribution des images avant toute publication publique ou réutilisation.
