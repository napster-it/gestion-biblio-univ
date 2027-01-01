import { db } from '../config/db.js';

export async function findByEmail(email) {
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

export async function findById(id) {
  const [rows] = await db.execute('SELECT id, nom, email, role FROM users WHERE id = ?', [id]);
  return rows[0];
}

export async function create({ nom, email, passwordHash, role = 'user' }) {
  const [result] = await db.execute(
    'INSERT INTO users (nom, email, password_hash, role) VALUES (?, ?, ?, ?)',
    [nom, email, passwordHash, role]
  );
  return { id: result.insertId, nom, email, role };
}
