import { api } from './api.js';

const tbody = document.querySelector('tbody');
const message = document.querySelector('#message');

try {
  const books = await api('/books');
  if (!books.length) message.textContent = 'Aucun livre pour le moment.';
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
