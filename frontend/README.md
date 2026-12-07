# frontend/ — Membre B (Front & Doc)

Interface web LockIn (HTML/CSS/JS vanilla, sans framework).

## Fichiers

| Fichier       | Rôle                                                        |
|--------------|--------------------------------------------------------------|
| `index.html` | Structure : en-tête avec logo, formulaire, liste des entrées |
| `style.css`  | Thème sombre, cartes, boutons                               |
| `app.js`     | Logique CRUD : fetch vers l'API `http://localhost:3000/entries` |

## Fonctionnalités

- **Ajouter** : formulaire (site, identifiant, mot de passe) → `POST /entries`
- **Afficher** : liste chargée au démarrage → `GET /entries`, mots de passe masqués
- **Révéler** : bouton par entrée → `GET /entries/:id` (déchiffre le mot de passe)
- **Modifier** : pré-remplit le formulaire → `PUT /entries/:id`
- **Supprimer** : confirmation puis `DELETE /entries/:id`

## Lancement

```bash
# Ouvrir index.html directement dans le navigateur, ou :
npx serve .   # puis http://localhost:3001
```

Le logo est le fichier `../assets/logo.svg` — il apparaît aussi en haut du README principal.
