# Todo List – Projet fil rouge Web front-end (ENSICAEN 2A)

Application de gestion de tâches réalisée en React dans le cadre des TP2 à TP6.

## Membres du groupe

- Yanis
- Abdelrahman
- Jamel Eddine Dridi

## Fonctionnalités

- Ajout, modification, suppression et validation de tâches
- Filtres : toutes, actives, terminées
- Statistiques des tâches terminées et restantes
- Archivage et restauration des tâches
- Données récupérées depuis l'API DummyJSON, avec gestion du chargement, des erreurs et retour arrière (rollback) en cas d'échec
- Traduction français / anglais
- Navigation entre les pages : accueil, tâches, archives, page 404
- Navigation au clavier et accessibilité

## Technologies

- React + Vite
- Context et Reducer pour l'état global
- Hook personnalisé `useTodoApi`
- React Router (`HashRouter`)
- Lingui pour l'internationalisation

## Lancer le projet

Node.js 22 ou plus est nécessaire.

```bash
yarn install
yarn run dev
```

Puis ouvrir http://localhost:5173

Pour mettre à jour les traductions :

```bash
yarn run extract
yarn run compile
```

## Structure

```
src/
├── assets/
├── components/
│   ├── ErrorPages/      page 404
│   ├── Home/            page d'accueil
│   ├── Navbar/          barre de navigation (code fourni + navigation clavier)
│   ├── TodoList/        TodoList, TodoItem, TodoForm
│   ├── Header
│   ├── LangSelector
│   └── ArchivedTaskList
├── contexts/            TodoContext
├── hooks/               useTodoApi
├── reducers/            TodoReducer
├── locales/             traductions fr / en
├── i18n.js
├── path.js
├── App.jsx
└── main.jsx
```

## Répartition du travail

| Membre | Travail réalisé |
|---|---|
| Yanis | Création du projet Vite, installation de Lingui et React Router, arborescence, `path.js`, `TodoReducer`, `useTodoApi`, `TodoContext` |
| Abdelrahman | Dépôt du projet, `Header`, `LangSelector`, page 404, page d'accueil, `ArchivedTaskList` |
| Jamel | Intégration du `TodoProvider` et des routes, `TodoForm`, `TodoItem`, `TodoList` (statistiques, filtres, empty-state), `Navbar` (code fourni complété avec la navigation clavier), CSS de l'application, langue de la page, nettoyage du projet |

## Remarque

La configuration Lingui de l'énoncé ne fonctionnait plus avec `@vitejs/plugin-react` en version 6 : l'option `babel` est ignorée. Nous avons ajouté `macroTransform: true` au plugin Lingui dans `vite.config.js`, comme l'indique la documentation de `@lingui/vite-plugin`.