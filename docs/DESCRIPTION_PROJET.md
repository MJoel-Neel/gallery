# Description du projet

## Présentation

Gallery est une galerie photographique front-end qui rassemble douze images. Elle met en avant des scènes d'architecture urbaine, des paysages naturels et des moments associés au voyage.

L'objectif est de proposer une expérience de consultation visuelle simple, soignée et adaptée aux écrans mobiles comme aux grands écrans.

## Objectifs

- Présenter les photographies dans une grille visuelle responsive.
- Permettre de retrouver une image avec des catégories et une recherche.
- Consulter chaque photographie dans une visionneuse grand format.
- Rester léger, rapide à charger et facile à maintenir.
- Fonctionner sans backend, base de données ou dépendance JavaScript.

## Fonctionnalités

### Galerie responsive

Les photographies sont organisées dans une grille CSS Grid. Les proportions sont adaptées à la composition de la galerie et les images remplissent leurs cartes sans déformation.

### Catégories

Trois catégories sont proposées : Architecture, Paysages et Voyages. Un filtre permet d'afficher les photographies correspondantes.

### Recherche

La recherche côté navigateur examine les titres et les mots-clés associés aux photographies. Elle peut être combinée avec un filtre de catégorie.

### Visionneuse

Un clic ouvre une visionneuse basée sur l'élément HTML `dialog`. Elle affiche l'image originale, son titre et sa catégorie. Les boutons et les flèches du clavier permettent de naviguer dans les résultats visibles.

### Optimisation des images

Les fichiers JPEG originaux sont conservés dans `galleryModele2/`. Des dérivés WebP sont utilisés dans la grille afin de limiter le poids transféré.

## Public visé

Le projet s'adresse aux visiteurs souhaitant parcourir une petite collection photographique, ainsi qu'aux développeurs souhaitant disposer d'un exemple de galerie statique en HTML, CSS et JavaScript natifs.

## Périmètre et limites

Gallery ne comporte pas de compte utilisateur, d'administration, de téléversement, de stockage distant ni de base de données. Le contenu est géré directement dans les fichiers du projet.

Les catégories, titres et mots-clés sont édités manuellement. Les droits de redistribution des photographies doivent être vérifiés avant une mise en ligne publique.
