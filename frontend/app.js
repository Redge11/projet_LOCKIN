// app.js — Logique CRUD du frontend LockIn
// Communique avec l'API du Membre A : GET/POST/PUT/DELETE sur /entries

const API_BASE = 'http://localhost:3000'; // adresse de l'API backend

const form = document.getElementById('entry-form');
const formTitle = document.getElementById('form-title');
const entryId = document.getElementById('entry-id');
const siteInput = document.getElementById('site');
const loginInput = document.getElementById('login');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const list = document.getElementById('entries-list');
const emptyState = document.getElementById('empty-state');

// ----- Lecture (Read) : charger et afficher la liste -----
async function loadEntries() {
  const res = await fetch(`${API_BASE}/entries`);
  const entries = await res.json();

  list.innerHTML = '';
  emptyState.classList.toggle('hidden', entries.length > 0);

  entries.forEach((entry) => {
    const li = document.createElement('li');
    li.className = 'entry';

    li.innerHTML = `
      <span class="site">${escapeHtml(entry.site)}</span>
      <span class="login">${escapeHtml(entry.login)}</span>
      <span class="pwd" data-id="${entry.id}">********</span>
      <span class="spacer"></span>
    `;

    // Bouton "révéler" : appelle GET /entries/:id pour déchiffrer le mot de passe
    const revealBtn = makeButton('Reveler', () => toggleReveal(entry.id), 'small ghost');
    const editBtn = makeButton('Modifier', () => startEdit(entry), 'small');
    const deleteBtn = makeButton('Supprimer', () => deleteEntry(entry.id), 'small danger');

    li.append(revealBtn, editBtn, deleteBtn);
    list.appendChild(li);
  });
}

function makeButton(label, onClick, classes) {
  const btn = document.createElement('button');
  btn.textContent = label;
  btn.className = `btn ${classes}`;
  btn.addEventListener('click', onClick);
  return btn;
}

async function toggleReveal(id) {
  const span = list.querySelector(`.pwd[data-id="${id}"]`);
  if (span.dataset.shown === '1') {
    span.textContent = '********';
    span.dataset.shown = '0';
    return;
  }
  const res = await fetch(`${API_BASE}/entries/${id}`);
  const entry = await res.json();
  span.textContent = entry.password;
  span.dataset.shown = '1';
}

// ----- Ajout (Create) et modification (Update) via le formulaire -----
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    site: siteInput.value.trim(),
    login: loginInput.value.trim(),
    password: passwordInput.value,
  };

  const id = entryId.value;
  const url = id ? `${API_BASE}/entries/${id}` : `${API_BASE}/entries`;
  const method = id ? 'PUT' : 'POST';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  resetForm();
  loadEntries();
});

// Pré-remplit le formulaire pour modifier une entrée existante
function startEdit(entry) {
  entryId.value = entry.id;
  siteInput.value = entry.site;
  loginInput.value = entry.login;
  passwordInput.value = '';
  passwordInput.placeholder = 'Nouveau mot de passe (laisser vide pour conserver)';
  formTitle.textContent = 'Modifier une entrée';
  submitBtn.textContent = 'Enregistrer';
  cancelBtn.classList.remove('hidden');
  siteInput.focus();
}

function resetForm() {
  form.reset();
  entryId.value = '';
  passwordInput.placeholder = 'ex : S3cure!2026';
  formTitle.textContent = 'Ajouter une entrée';
  submitBtn.textContent = 'Ajouter';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);

// ----- Suppression (Delete) -----
async function deleteEntry(id) {
  if (!confirm('Supprimer cette entrée ?')) return;
  await fetch(`${API_BASE}/entries/${id}`, { method: 'DELETE' });
  loadEntries();
}

// Sécurité : échapper le HTML pour éviter les injections dans la liste
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

loadEntries();
