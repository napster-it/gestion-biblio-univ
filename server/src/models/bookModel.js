import { db } from '../config/db.js';

export async function findAll() {
  const [rows] = await db.execute('SELECT * FROM books ORDER BY titre');
  return rows;
}

export async function findById(id) {
  const [rows] = await db.execute('SELECT * FROM books WHERE id = ?', [id]);
  return rows[0];
}