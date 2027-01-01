import { api } from './api.js';

const form = document.querySelector('form');
const tbody = document.querySelector('tbody');
const message = document.querySelector('#message');
const cancel = document.querySelector('#cancel');
let editId = null;

const button = (text, onclick) =>
  Object.assign(document.createElement('button'), { type: 'button', textContent: text, onclick });

function reset() {
  editId = null;
  form.reset();
  document.querySelector('h2').textContent = 'Ajouter un livre';
  cancel.hidden = true;
}

function edit(book) {
  editId = book.id;
  for (const key of ['isbn', 'titre', 'auteur', 'categorie', 'total_exemplaires']) {
    form.elements[key].value = book[key] ?? '';
  }
  document.querySelector('h2').textContent = 'Modifier un livre';
  cancel.hidden = false;
  form.scrollIntoView();
}

async function remove(book) {
  if (!confirm(`Supprimer « ${book.titre} » ?`)) return;
  try {
    await api(`/books/${book.id}`, undefined, 'DELETE');
    if (editId === book.id) reset();
    await load();
  } catch (err) {
    message.textContent = err.message;
  }
}

async function load() {
  const books = await api('/books');
  tbody.replaceChildren();
  for (const book of books) {
    const row = tbody.insertRow();
    row.insertCell().textContent = book.titre;
    row.insertCell().textContent = book.auteur;
    row.insertCell().textContent = book.total_exemplaires;
    row.insertCell().append(button('Modifier', () => edit(book)), ' ', button('Supprimer', () => remove(book)));
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  const data = Object.fromEntries(new FormData(form));
  data.total_exemplaires = Number(data.total_exemplaires);
  try {
    if (editId) await api(`/books/${editId}`, data, 'PUT');
    else await api('/books', data);
    reset();
    await load();
  } catch (err) {
    message.textContent = err.message;
  }
});

cancel.addEventListener('click', reset);
load().catch((err) => (message.textContent = err.message));
