# backend/ — Membre A (Back & Data)

API CRUD du gestionnaire de mots de passe **LockIn** (Express + SQLite).

## Fichiers

| Fichier       | Rôle                                                                  |
|--------------|-----------------------------------------------------------------------|
| `server.js`  | Serveur Express + routes CRUD sur `/entries`                          |
| `db.js`      | Création de la base SQLite et de la table `entries`                    |
| `utils.js`   | Chiffrement AES-256-GCM des mots de passe (jamais en clair en base)    |
| `package.json` | Dépendances (`express`, `better-sqlite3`) et script `npm start`      |

## Base de données

Table `entries` : `id`, `site`, `login`, `password` (chiffré, format `iv:tag:data`), `created_at`.

Le fichier de base (`lockin.db`) est créé au premier démarrage dans ce dossier — il est **ignoré par Git** (`.gitignore`) car il contient des données sensibles.

## Lancement

```bash
cd backend
npm install
npm start
# -> API sur http://localhost:3000
```

## Routes

| Méthode | Route          | Description                        |
|---------|----------------|------------------------------------|
| GET     | `/entries`     | Liste (mots de passe masqués)      |
| GET     | `/entries/:id` | Détail (mot de passe déchiffré)    |
| POST    | `/entries`     | Ajouter une entrée                 |
| PUT     | `/entries/:id` | Modifier une entrée                |
| DELETE  | `/entries/:id` | Supprimer une entrée               |
