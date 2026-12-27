# 05 · Interactions

Le site utilise très peu de JavaScript, sans bibliothèque d'animation.

## Thème clair / sombre

- Par défaut, le site suit le réglage du système.
- Le bouton du header change le thème. Le choix est gardé dans le navigateur (`localStorage`, clé `theme`).
- Sans JavaScript, le site reste en clair et le bouton est masqué.

Le script est dans `src/layouts/Base.astro`, le bouton dans `src/components/ThemeToggle.astro`.

## Navigation

- Les pages changent **sans rechargement complet** (`ClientRouter` d'Astro). Un navigateur non compatible
  recharge simplement la page.
- Les liens internes sont **préchargés au survol** (`prefetch` dans `astro.config.mjs`).

## Animations

Sur l'accueil : l'en-tête apparaît à l'ouverture et le curseur du terminal clignote. Tout est en CSS, dans
`src/pages/[...locale]/index.astro`.

## Accessibilité

- Le réglage système « réduire les animations » est respecté.
- Le site s'utilise au clavier, avec un lien « Aller au contenu » en premier.
