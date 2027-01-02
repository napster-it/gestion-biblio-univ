import { db } from '../config/db.js';

// Dans LIKE, % et _ sont des jokers : on les échappe pour les chercher tels quels
const like = (v) => `%${v.replace(/[\\%_]/g, '\\$&')}%`;

export async function findAll(q) {
  if (!q) {
    const [rows] = await db.execute('SELECT * FROM books ORDER BY titre');
    return rows;
  }
  // L'ISBN est enregistré sans tirets ni espaces
  const isbn = q.replace(/[\s-]/g, '') || q;
  const [rows] = await db.execute(
    'SELECT * FROM books WHERE titre LIKE ? OR auteur LIKE ? OR isbn LIKE ? ORDER BY titre',
    [like(q), like(q), like(isbn)]
  );
  return rows;
}

export async function findById(id) {
  const [rows] = await db.execute('SELECT * FROM books WHERE id = ?', [id]);
  return rows[0];
}

export async function create({ isbn, titre, auteur, categorie, total_exemplaires }) {
  const [result] = await db.execute(
    'INSERT INTO books (isbn, titre, auteur, categorie, total_exemplaires) VALUES (?, ?, ?, ?, ?)',
    [isbn, titre, auteur, categorie, total_exemplaires]
  );
  return result.insertId;
}

export async function update(id, { isbn, titre, auteur, categorie, total_exemplaires }) {
  const [result] = await db.execute(
    'UPDATE books SET isbn = ?, titre = ?, auteur = ?, categorie = ?, total_exemplaires = ? WHERE id = ?',
    [isbn, titre, auteur, categorie, total_exemplaires, id]
  );
  return result.affectedRows;
}

export async function remove(id) {
  const [result] = await db.execute('DELETE FROM books WHERE id = ?', [id]);
  return result.affectedRows;
}
