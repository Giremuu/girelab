# 04 · Design

## Couleurs et tailles (`src/styles/tokens.css`)

Les couleurs, polices et tailles sont des **variables CSS** définies à un seul endroit.
Le thème clair est dans `:root`, le thème sombre dans `[data-theme='dark']` : pense à changer les deux.

| Variable | Usage |
|---|---|
| `--bg`, `--surface` | Fond du site, fond des cartes |
| `--fg`, `--muted` | Texte principal, texte secondaire |
| `--line`, `--line-strong` | Bordures |
| `--accent`, `--accent-soft` | Rouge : liens, titres, étiquettes |
| `--accent-fill`, `--on-accent` | Boutons pleins et leur texte |
| `--gold-*` | Or : « En poste », « En cours » |
| `--cta-*` | Bandeau de contact |
| `--term-*` | Panneau terminal (sombre dans les deux thèmes) |
| `--font`, `--font-mono` | Polices |
| `--text-*`, `--space-*` | Tailles de texte, espacements |
| `--container`, `--radius` | Largeur max du contenu, arrondi des cartes |

Avant de supprimer une variable, cherche son nom dans tout le projet.

Quelques couleurs sont écrites en dur : le favicon (`public/favicon.svg`), les drapeaux
(`LangSwitcher.astro`) et la couleur de la barre du navigateur (`theme-color` dans `Base.astro`).

## Styles communs (`src/styles/global.css`)

Classes utilisables partout : `.container`, `.card`, `.btn`, `.btn--ghost`, `.tags`, `.page-head`.

## Composants (`src/components/`)

| Composant | Rôle | Utilisé dans |
|---|---|---|
| `Section` | Titre, intro et contenu d'une section | Accueil, CV, Projets |
| `SkillCards` | Une carte par domaine de compétences | Accueil, CV |
| `Timeline` | Frise des expériences | Accueil, CV |
| `Degrees` | Diplômes et certifications | Accueil, CV |
| `ProjectList` | Grille de projets | Accueil, Projets, Jeux |
| `ContactPanel` | Bandeau rouge avec les liens de contact | Accueil, Contact |
| `CvDownload` | Bouton de téléchargement du CV | Accueil, CV |
| `ComingSoon` | Message « Bientôt » | Projets, Jeux |
| `LangSwitcher` | Drapeaux de langue | Header |
| `ThemeToggle` | Bouton clair / sombre | Header |

Le `<style>` d'un fichier `.astro` ne s'applique qu'à ce composant.

## Gabarits (`src/layouts/`)

- **`Base.astro`** : toutes les pages (`<head>`, header, footer, thème).
- **`ProjectPage.astro`** : une fiche projet ou jeu, avec la carte « Infos » à droite.

## Mobile

Les colonnes passent en une seule entre 820 et 960px selon la page. Sous 640px, la navigation passe sur sa
propre ligne. Les seuils sont dans les blocs `@media` de chaque fichier.
