import { db } from '../config/db.js';

// Les fonctions qui reçoivent `conn` s'exécutent dans la transaction du service.

export async function lockUser(conn, userId) {
  const [rows] = await conn.execute('SELECT id FROM users WHERE id = ? FOR UPDATE', [userId]);
  return rows[0];
}

export async function lockBook(conn, bookId) {
  const [rows] = await conn.execute('SELECT id, total_exemplaires FROM books WHERE id = ? FOR UPDATE', [bookId]);
  return rows[0];
}

export async function findActiveByUser(conn, userId) {
  const [rows] = await conn.execute('SELECT book_id FROM loans WHERE user_id = ? AND date_retour IS NULL', [userId]);
  return rows;
}

export async function countActiveByBook(conn, bookId) {
  const [rows] = await conn.execute('SELECT COUNT(*) AS n FROM loans WHERE book_id = ? AND date_retour IS NULL', [bookId]);
  return rows[0].n;
}

export async function create(conn, userId, bookId, days) {
  const [result] = await conn.execute(
    'INSERT INTO loans (user_id, book_id, date_emprunt, date_prevue) VALUES (?, ?, CURDATE(), CURDATE() + INTERVAL ? DAY)',
    [userId, bookId, days]
  );
  return result.insertId;
}

export async function hasUnpaidPenalty(conn, userId) {
  const [rows] = await conn.execute('SELECT 1 FROM loans WHERE user_id = ? AND penalite > 0 AND penalite_payee = FALSE LIMIT 1', [userId]);
  return rows.length > 0;
}

export async function lockLoan(conn, id) {
  const [rows] = await conn.execute('SELECT id, book_id, date_retour, penalite, penalite_payee FROM loans WHERE id = ? FOR UPDATE', [id]);
  return rows[0];
}

// R3 : jours de retard x tarif, jamais négatif
export async function markReturned(conn, id, tarif) {
  await conn.execute(
    'UPDATE loans SET date_retour = CURDATE(), penalite = GREATEST(DATEDIFF(CURDATE(), date_prevue), 0) * ? WHERE id = ?',
    [tarif, id]
  );
}

export async function markPaid(conn, id) {
  await conn.execute('UPDATE loans SET penalite_payee = TRUE WHERE id = ?', [id]);
}

const SELECT = `
  SELECT l.id, l.user_id AS userId, u.nom AS utilisateur,
         l.book_id AS bookId, b.titre, b.auteur,
         DATE_FORMAT(l.date_emprunt, '%Y-%m-%d') AS dateEmprunt,
         DATE_FORMAT(l.date_prevue, '%Y-%m-%d') AS datePrevue,
         DATE_FORMAT(l.date_retour, '%Y-%m-%d') AS dateRetour,
         l.penalite, l.penalite_payee AS penalitePayee
  FROM loans l
  JOIN users u ON u.id = l.user_id
  JOIN books b ON b.id = l.book_id`;

export async function findById(id) {
  const [rows] = await db.execute(`${SELECT} WHERE l.id = ?`, [id]);
  return rows[0];
}

export async function findByUser(userId) {
  const [rows] = await db.execute(`${SELECT} WHERE l.user_id = ? ORDER BY l.id DESC`, [userId]);
  return rows;
}

export async function findAll() {
  const [rows] = await db.execute(`${SELECT} ORDER BY l.id DESC`);
  return rows;
}