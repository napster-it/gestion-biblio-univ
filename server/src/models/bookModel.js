import { db } from '../config/db.js';

export async function findAll() {
  const [rows] = await db.execute('SELECT * FROM books ORDER BY titre');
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
