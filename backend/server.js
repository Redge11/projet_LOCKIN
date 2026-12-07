// server.js — API CRUD de LockIn (Membre A)
// Routes (contrat arrêté avec le frontend dès le départ) :
//   GET    /entries       -> liste (mots de passe masqués)
//   GET    /entries/:id   -> détail (mot de passe déchiffré)
//   POST   /entries       -> ajouter
//   PUT    /entries/:id   -> modifier
//   DELETE /entries/:id   -> supprimer

const express = require('express');
const path = require('path');
const { initDb } = require('./db');
const { encrypt, decrypt } = require('./utils');

const app = express();
const PORT = process.env.PORT || 3000;

// Base SQLite (persistante : le fichier survit au redémarrage du serveur)
const db = initDb(process.env.DB_PATH || path.join(__dirname, 'lockin.db'));

app.use(express.json());

// CORS manuel : le frontend est servi séparément (frontend/)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// READ (liste) — mots de passe masqués pour ne pas les afficher par accident
app.get('/entries', (req, res) => {
  const rows = db.prepare('SELECT id, site, login, created_at FROM entries ORDER BY id DESC').all();
  res.json(rows.map((r) => ({ ...r, password: '********' })));
});

// READ (détail) — mot de passe déchiffré (bouton "révéler" du frontend)
app.get('/entries/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM entries WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Entrée introuvable' });
  res.json({ ...row, password: decrypt(row.password) });
});

// CREATE
app.post('/entries', (req, res) => {
  const { site, login, password } = req.body || {};
  if (!site || !login || !password) {
    return res.status(400).json({ error: 'Champs requis : site, login, password' });
  }
  const info = db
    .prepare('INSERT INTO entries (site, login, password, created_at) VALUES (?, ?, ?, ?)')
    .run(site, login, encrypt(password), new Date().toISOString());
  res.status(201).json({ id: info.lastInsertRowid, site, login, password });
});

// UPDATE
app.put('/entries/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM entries WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Entrée introuvable' });

  const site = req.body.site ?? row.site;
  const login = req.body.login ?? row.login;
  const password = req.body.password ? encrypt(req.body.password) : row.password;

  db.prepare('UPDATE entries SET site = ?, login = ?, password = ? WHERE id = ?')
    .run(site, login, password, row.id);
  res.json({ id: row.id, site, login, password: req.body.password ?? decrypt(row.password) });
});

// DELETE
app.delete('/entries/:id', (req, res) => {
  const info = db.prepare('DELETE FROM entries WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Entrée introuvable' });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`🔒 LockIn API démarrée sur http://localhost:${PORT}`);
});
