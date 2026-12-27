# girelab

Site personnel de **Gwilherm « Giremuu » Le Gallic** (cybersécurité blue team · sysadmin) : CV, projets,
jeux et contact. En ligne sur **[girelab.dev](https://girelab.dev)**.

Direction artistique : portfolio en cartes, rouge profond et touche d'or, police Schibsted Grotesk
(JetBrains Mono pour le terminal), thème clair ou sombre au choix (réglage du système par défaut),
en français et en anglais.

## Démarrer

```sh
npm install        # une seule fois (Node 22.23.4 minimum)
npm run dev        # http://localhost:4321, rechargé à chaque sauvegarde
```

| Commande | Rôle |
|---|---|
| `npm run build` | Générer le site dans `dist/` |
| `npm run preview` | Tester le site généré en local |
| `npx astro check` | Vérifier qu'il n'y a pas d'erreur TypeScript |

## Modifier le contenu, en bref

| Quoi | Où |
|---|---|
| CV | `src/data/cv/fr.yaml`, `en.yaml` |
| CV en PDF (bouton « Télécharger le CV ») | `public/cv/cv-fr.pdf`, `cv-en.pdf` |
| Liens de contact | `src/data/contact.ts` |
| Textes d'interface (menus, boutons, titres) | `src/i18n/ui.ts` |
| Projet ou jeu | `src/content/projects/fr/<nom>.md` (+ `en/`), modèles dans `Documentations/modeles-fiches/` |
| Couleurs, tailles | `src/styles/tokens.css` |

## Documentation

Tout est expliqué dans **[Documentations/](Documentations/README.md)** : présentation, architecture,
contenu, design, interactions, langues, mise en ligne et dépannage.

## Stack

[Astro](https://astro.build) (site statique) · TypeScript · CSS sans framework · Fontsource (polices) ·
GitHub Actions + GitHub Pages (déploiement).

## Licence

Code et contenu © Gwilherm Le Gallic. Tous droits réservés.
