# Todo List – Projet fil rouge Web front-end (ENSICAEN 2A)

Application de gestion de tâches réalisée en React dans le cadre des TP2 à TP6.

## Membres du groupe

- Yanis
- Abdelrahman
- Jamel Eddine Dridi

## Fonctionnalités

- Ajout, modification (double-clic ou bouton, sauvegarde sur `Entrée` / perte de focus, annulation sur `Échap`), suppression et validation de tâches
- Filtres : toutes, actives, terminées
- Statistiques des tâches terminées et restantes
- Archivage et restauration des tâches
- Données récupérées depuis l'API DummyJSON, avec mise à jour optimiste, gestion du chargement, des erreurs et retour arrière (*rollback*) en cas d'échec réseau
- Traduction français / anglais dynamique (avec gestion des pluriels)
- Navigation entre les pages : accueil, tâches, archives, page 404
- Navigation complète au clavier et accessibilité (WCAG / RGAA)

## Technologies

- React 19 + Vite
- Context API et `useReducer` pour l'état global
- Hooks personnalisés (`useTodoApi`, `useDocumentTitle`)
- React Router (`HashRouter`, compatible avec un déploiement sur GitLab Pages)
- Lingui pour l'internationalisation
- Lucide React pour les icônes

## Lancer le projet

Node.js 22+ est nécessaire (Node 24 recommandé avec les dernières versions de Lingui).

```bash
yarn install
yarn run dev
```

Puis ouvrir `http://localhost:5173`.

Autres commandes utiles :

```bash
yarn run extract --clean   # Mettre à jour les catalogues de traduction
yarn run compile           # Compiler les traductions
yarn run lint              # Vérifier le code avec ESLint
yarn run build             # Générer le build de production
```

## Structure

```text
src/
├── assets/
├── components/
│   ├── ErrorPages/      PageNotFound (page 404)
│   ├── Home/            Home (page d'accueil et aperçu des stats)
│   ├── Navbar/          Navbar (navigation clavier WAI-ARIA MenuBar)
│   ├── TodoList/        TodoList, TodoItem, TodoForm
│   ├── Header.jsx       En-tête, lien d'évitement, Navbar et LangSelector
│   ├── LangSelector.jsx Sélecteur de langue FR / EN
│   └── ArchivedTaskList.jsx
├── contexts/            TodoContext.js (hook), TodoProvider.jsx (provider)
├── hooks/               useTodoApi.js, useDocumentTitle.js
├── reducers/            TodoReducer.js
├── locales/             Catalogues de traduction fr / en (.po)
├── i18n.js
├── path.js
├── App.jsx
└── main.jsx
```

## Choix d'architecture et génie logiciel

Pour garder le code lisible, maintenable et facile à répartir à trois, nous avons structuré l'application en couches avec des dépendances à sens unique (`components` → `contexts` → `reducers` / `hooks`), sans dépendance circulaire :

- **Séparation des responsabilités (SRP)** : chaque dossier a un rôle précis. Les composants ne gèrent que l'affichage et les interactions utilisateur ; `TodoReducer` regroupe uniquement les transitions d'état pures et immuables ; les hooks personnalisés isolent les effets de bord (`useTodoApi` pour le réseau, `useDocumentTitle` pour le titre de l'onglet).
- **Découplage vis-à-vis de l'API (patron Adaptateur)** : `useTodoApi` sert d'adaptateur autour de DummyJSON. Il convertit le format externe (`todo` → `text`, ajout de `isEditing` et `archived`) et encapsule les limites de l'API de mock (remplacement de l'ID fictif `255` par `maxId + 1` à l'ajout, et tolérance aux erreurs `404` sur les tâches créées localement). Le reste de l'application ne dépend pas du format de DummyJSON.
- **Interface unifiée et séparation lectures / écritures (Façade & CQRS)** : `TodoProvider` joue le rôle de façade devant le reducer et l'API. Les composants consomment uniquement `useTodoContext()` sans manipuler directement `dispatch` ni `fetch`. L'interface exposée sépare clairement les commandes qui modifient l'état (`actions`) des requêtes pures qui calculent les vues filtrées et statistiques (`selectors`).
- **Résilience (UI optimiste + rollback)** : les mutations mettent à jour l'interface immédiatement, puis synchronisent l'API. En cas d'erreur réseau, l'état local est restauré à partir de la dernière copie cohérente de `useTodoApi` (en conservant l'état d'archivage) et l'erreur est remontée à l'utilisateur.

## Accessibilité et qualité de code

Une attention particulière a été portée aux critères vus en cours (WCAG / RGAA niveau AA) :

- **Structure sémantique** : repères `<header>`, `<nav>`, `<main>`, `<footer>`, hiérarchie stricte d'un seul `<h1>` par vue et lien d'évitement (*Aller au contenu principal*).
- **Navigation clavier** : barre de navigation conforme au pattern WAI-ARIA *MenuBar* (`ArrowLeft`, `ArrowRight`, `ArrowDown`, `ArrowUp`, `Enter`, `Space`, `Escape`, `Tab`), gestion du focus visible (`:focus-visible`) et édition des tâches utilisable sans souris.
- **Technologies d'assistance** : attributs `aria-label` contextualisés sur les actions de chaque tâche, `aria-pressed` sur les filtres, `aria-hidden="true"` sur les icônes décoratives, zones dynamiques `role="status"` et `role="alert"` pour le chargement et les erreurs, mise à jour dynamique de `<html lang>` et de `document.title` selon la page et la langue.
- **Vérifications** : `yarn lint` (0 erreur, 0 warning) et `yarn build` validés, contrastes vérifiés et tests manuels au clavier et en mode hors-ligne.

## Répartition du travail

| Membre | Travail réalisé |
|---|---|
| Yanis | Initialisation du projet Vite, installation de Lingui et React Router, arborescence, `path.js`, `TodoReducer`, `useTodoApi`, `TodoContext` / `TodoProvider`, `useDocumentTitle`, audit final (lint, rollback, accessibilité et traductions) |
| Abdelrahman | Dépôt du projet, `Header`, `LangSelector`, page 404, page d'accueil, `ArchivedTaskList` |
| Jamel | Intégration du `TodoProvider` et des routes, `TodoForm`, `TodoItem`, `TodoList` (statistiques, filtres, empty-state), `Navbar` (navigation clavier), CSS de l'application, langue de la page, nettoyage du projet |

## Remarque technique

La configuration Lingui de l'énoncé ne fonctionnait plus avec `@vitejs/plugin-react` en version 6 : l'option `babel` est ignorée. Nous avons ajouté `macroTransform: true` au plugin Lingui dans `vite.config.js`, comme l'indique la documentation de `@lingui/vite-plugin`.