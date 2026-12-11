# Mission Frontend

Interface de gestion des chauffeurs et des véhicules, construite avec React 18 et Vite en JavaScript. Les dossiers `domain`, `application`, `infrastructure` et `ui` reprennent les frontières des modules backend.

## Lancer l’application

Prérequis : Node.js et le backend Spring Boot démarré sur `http://localhost:8080`.

```sh
npm install
cp .env.example .env
npm run dev
```

Ouvrez l’adresse affichée par Vite. Le proxy transmet `/v1` vers le backend. Laissez `VITE_API_BASE_URL` vide pour utiliser ce proxy, ou renseignez l’origine complète du backend (par exemple `http://localhost:8080`). Pour produire les fichiers statiques : `npm run build`.

## Architecture

Chaque domaine métier réside sous `src/modules/<module>/` :

- `domain/` contient les modèles, mappings DTO et validations sans React ni axios.
- `application/` orchestre les cas d’usage.
- `infrastructure/` appelle l’API via `shared/api/httpClient.js`.
- `ui/` contient les pages et composants du module.

Les éléments partagés (authentification, intercepteur JWT, composants et hooks) sont sous `src/shared/`. Les routes de l’application sont dans `src/router.jsx`.

## Ajouter un module

Créez `src/modules/<nom>/` avec `domain/`, `application/`, `infrastructure/` et `ui/`. Définissez le mapping DTO et la validation dans le domaine, les appels API dans un fichier `*Api.js`, puis orchestrez-les avec un service d’application. Les composants UI utilisent ce service ; ajoutez ensuite la route dans `src/router.jsx`. Déclarez les routes API sous `src/shared/api/endpoints.js`.
