import { api } from './api.js';
import { borrowButton } from './loans.js';

const id = new URLSearchParams(location.search).get('id');
const message = document.querySelector('#message');

try {
  const book = await api(`/books/${encodeURIComponent(id)}`);
  document.querySelector('h1').textContent = book.titre;
  for (const key of ['auteur', 'isbn', 'categorie', 'total_exemplaires']) {
    document.querySelector(`#${key}`).textContent = book[key] ?? '';
  }
  document.querySelector('#actions').append(borrowButton(book.id));
} catch (err) {
  message.textContent = err.message;
}
