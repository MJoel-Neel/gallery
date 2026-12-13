# Guide d'utilisation

## 1. Prérequis

Gallery est un site statique. Un navigateur web récent suffit. Python 3 peut être utilisé pour démarrer facilement un serveur local, mais il n'est pas nécessaire au fonctionnement du site.

Aucune installation de paquet ou compilation n'est requise.

## 2. Installation

1. Extraire l'archive du projet.
2. Ouvrir le dossier `gallery`.
3. Vérifier que les dossiers `assets/`, `css/`, `js/` et `galleryModele2/` sont présents.

## 3. Lancement

### Ouvrir directement le fichier

Ouvrir `index.html` dans le navigateur.

### Démarrer un serveur local

Dans un terminal, depuis le dossier contenant `index.html` :

```bash
python3 -m http.server 8000
```

Visiter ensuite `http://localhost:8000`.

Pour arrêter le serveur, utiliser `Ctrl+C` dans le terminal.

## 4. Utiliser la galerie

- **Tout voir** affiche toutes les photographies.
- **Architecture**, **Paysages** et **Voyages** filtrent les images par catégorie.
- Le champ de recherche filtre les images selon leurs mots-clés et leur titre.
- La touche `/` place le curseur dans le champ de recherche (sauf lorsqu'un autre champ est actif).
- Cliquer sur une photographie ouvre la visionneuse.
- Les flèches gauche et droite permettent de changer de photographie.
- La touche `Échap` ou le bouton de fermeture ferme la visionneuse.
- Cliquer sur la zone sombre autour de l'image ferme également la visionneuse.

La recherche et les catégories peuvent être combinées.

## 5. Ajouter une photographie

1. Copier le fichier original dans `galleryModele2/`.
2. Générer une version WebP et la placer dans `assets/images/optimized/`.
3. Ajouter un bouton `.photo-card` dans la section `#photo-grid` du fichier `index.html`.
4. Ajouter un `data-index` unique, un `data-full` vers le JPEG original, un `data-category` pris en charge et des mots-clés dans `data-search`.
5. Ajouter une balise `img` avec un texte `alt` utile, les dimensions `width` et `height`, ainsi que le chemin de la version WebP.
6. Ajouter un titre et le libellé de catégorie dans `.photo-caption`.
7. Mettre à jour les compteurs visibles dans l'introduction et le bouton « Tout voir ».

Le chemin de l'image originale doit être renseigné dans `data-full` (par exemple `galleryModele2/13.jpg`) afin que la visionneuse puisse l'afficher.

## 6. Personnalisation

- Styles et responsive : `css/style.css`.
- Comportements, filtres et visionneuse : `js/gallery.js`.
- Contenu, titres, catégories et mots-clés : `index.html`.
- Icône du site : `assets/favicon.svg`.

La favicon peut être remplacée en conservant le chemin ou en modifiant le lien `rel="icon"` dans le `<head>`.

## 7. Déploiement

Publier l'ensemble du dossier sur un hébergement statique. Ne pas déplacer séparément les dossiers de ressources : les chemins relatifs doivent rester valides.
