<p align="center">
  <img src="assets/logo.svg" alt="Logo LockIn" width="150"/>
</p>

# 🔒 LockIn — Gestionnaire de mots de passe

**LockIn** est une application web de gestion de mots de passe développée dans le cadre du module **Méthodologie DevOps** (étude de cas pratique, travail en binôme sur GitHub). Elle permet d'enregistrer des identifiants (site, login, mot de passe) dans une **base de données SQLite persistante**, avec les **mots de passe chiffrés** côté serveur.

## 1. Identité du projet

- **Nom** : LockIn (« lock in » : verrouiller ses identifiants)
- **Concept** : un gestionnaire de mots de passe simple — l'utilisateur enregistre ses paires site / login / mot de passe et les retrouve à chaque visite.
- **Opérations CRUD** :
  - **Create** : ajout d'une entrée via le formulaire (site, identifiant, mot de passe)
  - **Read** : liste des entrées, avec bouton *Révéler* pour déchiffrer un mot de passe
  - **Update** : bouton *Modifier* qui pré-remplit le formulaire
  - **Delete** : bouton *Supprimer* (avec confirmation)
- **Persistance** : les données sont stockées dans un fichier SQLite (`backend/lockin.db`). Arrêtez complètement le serveur et relancez-le : les entrées sont toujours là.
- **Sécurité** : les mots de passe ne sont **jamais stockés en clair** — ils sont chiffrés en AES-256-GCM avec une clé dérivée de `SECRET_KEY` (fichier `.env`, non versionné).

## 2. Guide d'installation et de lancement

### Prérequis

- **Node.js >= 18** ([nodejs.org](https://nodejs.org))
- Git

### Installation pas à pas

```bash
# 1. Cloner le dépôt
git clone https://github.com/Redge11/projet_LOCKIN.git
cd projet_LOCKIN

# 2. Configurer les variables d'environnement (optionnel)
cp .env.example backend/.env
# -> adapter PORT, DB_PATH et SECRET_KEY si besoin (par défaut ça marche tel quel)

# 3. Lancer le backend (API + base de données)
cd backend
npm install
npm start
# -> "🔒 LockIn API démarrée sur http://localhost:3000"

# 4. Ouvrir l'interface
cd ../frontend
# Ouvrez le fichier index.html dans votre navigateur
# (ou servez le dossier : npx serve .  puis http://localhost:3001)
```

**Test de persistance** (Objectif 2 du cahier des charges) : ajoutez une entrée, arrêtez le serveur avec `Ctrl+C`, relancez avec `npm start`, rechargez la page — vos entrées sont toujours présentes.

## 3. Architecture & explication du code

```
projet_LOCKIN/
├── assets/
│   └── logo.svg        # Logo LockIn (aussi affiché en haut du README)
├── backend/            # Membre A — API + base de données
│   ├── server.js       # Serveur Express et routes CRUD /entries
│   ├── db.js           # Création de la base SQLite (table entries)
│   ├── utils.js        # Chiffrement / déchiffrement AES-256-GCM
│   └── package.json    # Dépendances (express, better-sqlite3)
├── frontend/           # Membre B — interface web
│   ├── index.html      # Structure de la page (formulaire + liste)
│   ├── style.css       # Thème sombre
│   └── app.js          # Logique CRUD, appels fetch vers l'API
├── .env.example        # Modèle de variables d'environnement (sans secrets)
├── .gitignore          # Ignore node_modules, .env, *.db, etc.
└── README.md           # Ce fichier
```

### Communication Front ↔ Back

Le frontend (`frontend/app.js`) appelle l'API HTTP du backend via `fetch` sur `http://localhost:3000` :

| Méthode | Route          | Description                      | Réponse                          |
|---------|----------------|----------------------------------|----------------------------------|
| GET     | `/entries`     | Lister les entrées               | Liste avec mots de passe masqués |
| GET     | `/entries/:id` | Détail d'une entrée              | Mot de passe déchiffré           |
| POST    | `/entries`     | Ajouter une entrée               | Entrée créée (201)               |
| PUT     | `/entries/:id` | Modifier une entrée              | Entrée mise à jour               |
| DELETE  | `/entries/:id` | Supprimer une entrée             | 204 No Content                   |

### Base de données

Une seule table `entries` :

| Colonne      | Type    | Rôle                                        |
|--------------|---------|---------------------------------------------|
| `id`         | INTEGER | Clé primaire auto-incrémentée               |
| `site`       | TEXT    | Nom du site / de l'application              |
| `login`      | TEXT    | Identifiant de l'utilisateur                |
| `password`   | TEXT    | Mot de passe **chiffré** (format `iv:tag:data`) |
| `created_at` | TEXT    | Date de création (ISO 8601)                 |

Le chiffrement AES-256-GCM (`backend/utils.js`) utilise un vecteur d'initialisation aléatoire et une clé dérivée de `SECRET_KEY` par SHA-256. Le backend ajoute les en-têtes CORS pour autoriser le frontend, servi séparément, à appeler l'API.

## 4. Détail des étapes réalisées sur GitHub

- **Dépôt** : `Redge11/projet_LOCKIN` (public), créé avec README initial.
- **Collaborateurs** : `Majid017` et `K0aalan` invités via Settings → Collaborators.
- **Répartition** :
  - Membre A (Back & Data) — branche `back` : `package.json`, `db.js`, `utils.js`, `server.js`
  - Membre B (Front & Doc) — branche `front` : `logo.svg`, `index.html`, `style.css`, `app.js`, `README.md`
- **Commits** : 10 commits avec messages descriptifs (« Ajout du chiffrement AES-256-GCM », « Ajout de la logique CRUD du frontend », …), aucun « Big Bang Commit ».
- **Issues** : 4 tickets (base de données, interface, connexion front/back, documentation) assignés aux membres.
- **Pull Requests** : PR `back → main` et PR `front → main`, relues par le binôme puis fusionnées dans `main`.

## 5. Retour d'expérience sur l'utilisation de l'IA

Nous avons utilisé un assistant IA comme accélérateur de développement, tout en gardant la maîtrise de chaque fichier livré (Objectif 5).

**Comment nous l'avons utilisé** : mise en place du dépôt et des branches, génération du squelette backend/frontend selon l'arborescence imposée par le cahier des charges, rédaction du README. Chaque fichier généré a été relu, testé puis commité séparément.

**Exemple de prompt 1** :
> « Crée le backend d'un gestionnaire de mots de passe en Node/Express avec une base SQLite. Respecte l'arborescence /backend, expose les routes CRUD sur /entries, chiffre les mots de passe en AES-256-GCM avec la variable SECRET_KEY, et explique chaque fichier généré. »

**Exemple de prompt 2** :
> « Crée le frontend LockIn : formulaire d'ajout, liste des entrées avec boutons Révéler / Modifier / Supprimer, connecté à l'API http://localhost:3000 sur les routes /entries. Utilise du HTML/CSS/JS vanilla sans framework. »

**Erreur de l'IA que nous avons dû corriger** : l'assistant a d'abord proposé d'utiliser le paquet `sqlite3`, qui nécessite une compilation native souvent problématique selon les machines. Nous l'avons remplacé par `better-sqlite3` (binaires pré-compilés, installation fiable) et adapté le code (`db.prepare(...).run(...)` au lieu des callbacks).

---

*Membres du projet : [@Redge11](https://github.com/Redge11), [@Majid017](https://github.com/Majid017), [@K0aalan](https://github.com/K0aalan)*
