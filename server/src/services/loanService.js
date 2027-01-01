import { db } from '../config/db.js';
import * as loans from '../models/loanModel.js';
import * as reservations from './reservationService.js';
import { HttpError } from '../utils/httpError.js';

const DUREE_JOURS = 14; // R1
const MAX_PRETS = 3;    // R2
const TARIF_RETARD = 5; // R3 : DH par jour de retard

async function transaction(work) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const result = await work(conn);
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally {
    conn.release();
  }
}

export async function borrow(userId, bookId) {
  const id = await transaction(async (conn) => {
    // Les deux verrous empêchent de dépasser la limite ou de prendre deux fois le dernier exemplaire
    if (!(await loans.lockUser(conn, userId))) throw new HttpError(401, 'Compte introuvable');
    if (await loans.hasUnpaidPenalty(conn, userId)) // R4
      throw new HttpError(409, 'Emprunt bloqué : vous avez une pénalité impayée');
    const book = await loans.lockBook(conn, bookId);
    if (!book) throw new HttpError(404, 'Livre introuvable');

    const active = await loans.findActiveByUser(conn, userId);
    if (active.some((l) => l.book_id === bookId)) throw new HttpError(409, 'Vous avez déjà emprunté ce livre');
    if (active.length >= MAX_PRETS) throw new HttpError(409, `Limite de ${MAX_PRETS} prêts atteinte`);

    const taken = await loans.countActiveByBook(conn, bookId);
    const held = await reservations.countHeldForOthers(conn, bookId, userId);
    if (book.total_exemplaires - taken - held <= 0) throw new HttpError(409, 'Aucun exemplaire disponible');

    const loanId = await loans.create(conn, userId, bookId, DUREE_JOURS);
    await reservations.markHonored(conn, bookId, userId);
    return loanId;
  });
  return loans.findById(id);
}

export async function giveBack(loanId) {
  await transaction(async (conn) => {
    const loan = await loans.lockLoan(conn, loanId);
    if (!loan) throw new HttpError(404, 'Prêt introuvable');
    if (loan.date_retour) throw new HttpError(409, 'Ce prêt est déjà rendu');
    await loans.lockBook(conn, loan.book_id);
    await loans.markReturned(conn, loanId, TARIF_RETARD);
    await reservations.onBookReturned(conn, loan.book_id);
  });
  return loans.findById(loanId);
}

export async function pay(loanId) {
  await transaction(async (conn) => {
    const loan = await loans.lockLoan(conn, loanId);
    if (!loan) throw new HttpError(404, 'Prêt introuvable');
    if (Number(loan.penalite) <= 0) throw new HttpError(409, 'Aucune pénalité sur ce prêt');
    if (loan.penalite_payee) throw new HttpError(409, 'Pénalité déjà payée');
    await loans.markPaid(conn, loanId);
  });
  return loans.findById(loanId);
}