# ==========================================================
# 🔒 LockIn — Gestionnaire de mots de passe
# ==========================================================
<p align="center">
  <img src="assets/logo.png" alt="Logo LockIn" width="150"/>
</p>

# 🔒 LockIn

> ⚠️ **TODO (Membre B)** : placer le logo `logo.png` dans le dossier `assets/` puis remplacer ce texte.

**LockIn** est un gestionnaire de mots de passe web développé dans le cadre du module **Méthodologie DevOps** (étude de cas pratique, travail en binôme sur GitHub).

## 1. Identité du projet

- **Nom** : LockIn
- **Concept** : permettre à un utilisateur d'enregistrer, consulter, modifier et supprimer ses identifiants (site, login, mot de passe) de façon sécurisée.
- **Opérations CRUD** : Ajouter (Create), Afficher (Read), Modifier (Update), Supprimer (Delete) des entrées stockées en base de données.
- **Persistance** : les données sont stockées dans une base SQLite — elles survivent à l'arrêt et au redémarrage de l'application.

## 2. Guide d'installation et de lancement

> ⚠️ **TODO (Membre A + B)** : compléter avec les commandes réelles une fois le code écrit.

### Prérequis
- Node.js >= 18 (ou Python >= 3.10, selon la stack choisie)
- Git

### Installation
```bash
# 1. Cloner le dépôt
git clone https://github.com/Redge11/projet_LOCKIN.git
cd projet_LOCKIN

# 2. Lancer le backend (Membre A)
cd backend
npm install            # ou : pip install -r requirements.txt
cp .env.example .env   # puis adapter si besoin
npm start

# 3. Lancer le frontend (Membre B)
cd ../frontend
# ouvrir index.html dans le navigateur, ou :
npx serve .
```

## 3. Architecture & explication du code

```
projet_LOCKIN/
├── assets/       # Logo (logo.png) + 2 captures d'écran de l'appli
├── backend/      # Code serveur, API CRUD et base de données (Membre A)
├── frontend/     # Interface web HTML/CSS/JS (Membre B)
├── .gitignore    # Fichiers ignorés (node_modules, .env, *.db...)
└── README.md     # Ce fichier
```

> ⚠️ **TODO** : expliquer ici la structure de la base de données (tables, colonnes) et les routes de l'API.

### Contrat API (accordé dès le départ entre Front et Back)

| Méthode | Route            | Description                        |
|---------|------------------|------------------------------------|
| GET     | `/entries`       | Lister toutes les entrées          |
| GET     | `/entries/:id`   | Afficher une entrée                |
| POST    | `/entries`       | Ajouter une entrée                 |
| PUT     | `/entries/:id`   | Modifier une entrée                |
| DELETE  | `/entries/:id`   | Supprimer une entrée               |

## 4. Détail des étapes réalisées sur GitHub

> ⚠️ **TODO** : à remplir au fil du projet.

- **Répartition** : Membre A (Back & Data) — branche `back` ; Membre B (Front & Doc) — branche `front`.
- **Issues** : voir l'onglet Issues (4 tickets : base de données, interface, connexion front/back, documentation).
- **Pull Requests** : chaque fonctionnalité validée est fusionnée vers `main` via une PR relue par le binôme.

## 5. Retour d'expérience sur l'utilisation de l'IA (Claude)

> ⚠️ **TODO** : à rédiger en fin de projet.

- Comment nous avons utilisé l'IA pour construire le projet.
- 2 exemples de prompts utiles.
- Au moins 1 erreur générée par l'IA que nous avons dû corriger nous-mêmes.

---

*Membre A : @Redge11 — Membres : @Majid017, @K0aalan*
