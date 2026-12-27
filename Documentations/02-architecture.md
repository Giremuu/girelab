# 02 · Architecture

## Les technologies

| Techno | Rôle |
|---|---|
| [Astro](https://astro.build) | Framework : transforme les fichiers `.astro`, `.yaml`, `.md` en pages HTML statiques |
| TypeScript | JavaScript typé pour la logique, ce qui détecte les erreurs avant le build |
| CSS | Styles et animations, sans framework |
| [Fontsource](https://fontsource.org) | Polices hébergées avec le site (pas d'appel à Google Fonts) |
| GitHub Actions + Pages | Build et hébergement automatiques |

## Le principe : un site statique

Astro fait tout le travail **au moment du build** (`npm run build`) : il lit le contenu, l'assemble avec les
composants et produit le dossier `dist/`, qui ne contient que du HTML, du CSS, un peu de JavaScript,
les polices et les PDF.

Il n'y a **ni serveur ni base de données** en production. Résultat : un site rapide, gratuit à héberger et
qui offre très peu de surface d'attaque.

```
 Contenu (YAML, Markdown)  ─┐
 Textes (src/i18n/ui.ts)   ─┼─►  Astro (build)  ─►  dist/ (HTML + CSS + JS)  ─►  GitHub Pages
 Composants (.astro)       ─┘
```

Dans le navigateur, le JavaScript ne sert qu'au thème clair / sombre et à la navigation
(voir [05 · Interactions](05-interactions.md)).

## Arborescence

```
girelab/
├── Documentations/          ← cette documentation + modèles de fiches
├── public/                  ← fichiers copiés tels quels dans le site
│   ├── favicon.svg
│   ├── robots.txt
│   └── cv/                  ← CV en PDF proposés au téléchargement
├── src/
│   ├── components/          ← briques réutilisables (voir 04 · Design)
│   ├── content/projects/    ← fiches projets / jeux, une par langue : fr/, en/
│   ├── content.config.ts    ← schémas du contenu (validation au build)
│   ├── data/
│   │   ├── contact.ts       ← liens de contact
│   │   └── cv/fr.yaml, en.yaml  ← le CV
│   ├── i18n/                ← langues : config, textes d'interface, chemins
│   ├── layouts/             ← gabarits : Base (toutes les pages), ProjectPage (fiches)
│   ├── lib/                 ← fonctions utilitaires (CV, projets)
│   ├── pages/               ← une page = un fichier (voir ci-dessous)
│   └── styles/              ← tokens.css (couleurs, tailles), global.css (base)
├── .github/workflows/deploy.yml  ← build + déploiement automatique
├── astro.config.mjs         ← configuration Astro (domaine, sitemap, préchargement)
└── package.json             ← dépendances et commandes npm
```

## Les pages et le routage

Dans Astro, **un fichier de `src/pages/` donne une adresse** :

| Fichier | Adresses générées |
|---|---|
| `src/pages/[...locale]/index.astro` | `/` et `/en/` |
| `src/pages/[...locale]/cv.astro` | `/cv/` et `/en/cv/` |
| `src/pages/[...locale]/[projets]/index.astro` | `/projets/` et `/en/projects/` |
| `src/pages/[...locale]/[projets]/[slug].astro` | `/projets/suzune-check/`, `/en/projects/suzune-check/`… |
| `src/pages/404.astro` | `/404.html` |

Les noms entre crochets sont des **paramètres** :

- `[...locale]` : chaque page est générée **une fois par langue** à partir d'un seul fichier (rien en français,
  `en` en anglais) ;
- `[projets]`, `[jeux]`, `[mentions]` : le nom de la section, **traduit selon la langue** (`projets` / `projects`),
  d'après la table `routeSegments` de `src/i18n/routes.ts` ;
- `[slug]` : une page par fiche projet (nom du fichier `.md`).

## Les commandes

```sh
npm install        # installer les dépendances (une fois)
npm run dev        # site local sur http://localhost:4321, rechargé à chaque sauvegarde
npm run build      # générer le site dans dist/
npm run preview    # servir dist/ en local pour vérifier le résultat final
npx astro check    # vérifier les types (erreurs TypeScript)
```
