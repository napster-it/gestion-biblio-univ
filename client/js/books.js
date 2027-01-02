import { api } from './api.js';

const form = document.querySelector('form');
const tbody = document.querySelector('tbody');
const message = document.querySelector('#message');
let timer;
let last = 0;

async function load() {
  const current = ++last;
  const q = form.elements.q.value.trim();
  try {
    const books = await api(`/books?q=${encodeURIComponent(q)}`);
    if (current !== last) return; // une recherche plus récente est en cours
    tbody.replaceChildren();
    message.textContent = books.length ? '' : q ? 'Aucun résultat.' : 'Aucun livre pour le moment.';
    for (const book of books) {
      const row = tbody.insertRow();
      const link = Object.assign(document.createElement('a'), {
        textContent: book.titre,
        href: `/pages/book.html?id=${book.id}`,
      });
      row.insertCell().append(link);
      row.insertCell().textContent = book.auteur;
      row.insertCell().textContent = book.categorie ?? '';
    }
  } catch (err) {
    message.textContent = err.message;
  }
}

// Recherche pendant la saisie, après 300 ms sans frappe
form.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(load, 300);
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  clearTimeout(timer);
  load();
});
load();
