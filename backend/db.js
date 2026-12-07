// db.js — Création et ouverture de la base SQLite LockIn
// La table `entries` stocke les identifiants enregistrés par l'utilisateur.

const Database = require('better-sqlite3');

function initDb(dbPath) {
  const db = new Database(dbPath);

  // Création de la table si elle n'existe pas encore.
  // Le mot de passe est stocké CHIFFRÉ (jamais en clair) : voir utils.js
  db.exec(`
    CREATE TABLE IF NOT EXISTS entries (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      site       TEXT NOT NULL,
      login      TEXT NOT NULL,
      password   TEXT NOT NULL,   -- chiffré AES-256-GCM (iv:tag:data)
      created_at TEXT NOT NULL
    )
  `);

  return db;
}

module.exports = { initDb };
