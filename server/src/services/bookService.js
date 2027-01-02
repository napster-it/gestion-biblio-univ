import QRCode from 'qrcode';
import * as books from '../models/bookModel.js';
import { HttpError } from '../utils/httpError.js';

const text = (v) => (typeof v === 'string' ? v.trim() : '');
const notFound = () => new HttpError(404, 'Livre introuvable');

function validate(body) {
  const isbn = text(body.isbn).replace(/[\s-]/g, '').toUpperCase();
  const titre = text(body.titre);
  const auteur = text(body.auteur);
  const categorie = text(body.categorie) || null;
  const total_exemplaires = body.total_exemplaires;

  if (!/^(\d{9}[\dX]|\d{13})$/.test(isbn)) throw new HttpError(400, 'ISBN : 10 ou 13 caractères');
  if (!titre || titre.length > 200) throw new HttpError(400, 'Titre obligatoire (200 caractères au maximum)');
  if (!auteur || auteur.length > 150) throw new HttpError(400, 'Auteur obligatoire (150 caractères au maximum)');
  if (categorie && categorie.length > 80) throw new HttpError(400, 'Catégorie : 80 caractères au maximum');
  if (!Number.isInteger(total_exemplaires) || total_exemplaires < 0 || total_exemplaires > 10000)
    throw new HttpError(400, 'Nombre d’exemplaires : entier entre 0 et 10000');

  return { isbn, titre, auteur, categorie, total_exemplaires };
}

function checkId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new HttpError(400, 'Identifiant invalide');
  return id;
}

const duplicate = (err) =>
  err.code === 'ER_DUP_ENTRY' ? new HttpError(409, 'Cet ISBN existe déjà') : err;

export const list = (q) => books.findAll(text(q).slice(0, 200));

export async function getOne(rawId) {
  const book = await books.findById(checkId(rawId));
  if (!book) throw notFound();
  return book;
}

// Le QR contient l'adresse de la fiche du livre
export async function qrCode(rawId, baseUrl) {
  const book = await getOne(rawId);
  const url = `${baseUrl}/pages/book.html?id=${book.id}`;
  return { url, image: await QRCode.toDataURL(url, { width: 220 }) };
}

export async function create(body) {
  const data = validate(body);
  try {
    const id = await books.create(data);
    return { id, ...data };
  } catch (err) {
    throw duplicate(err);
  }
}

export async function update(rawId, body) {
  const id = checkId(rawId);
  const data = validate(body);
  try {
    if (!(await books.update(id, data))) throw notFound();
  } catch (err) {
    throw duplicate(err);
  }
  return { id, ...data };
}

export async function remove(rawId) {
  try {
    if (!(await books.remove(checkId(rawId)))) throw notFound();
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2')
      throw new HttpError(409, 'Ce livre a des prêts ou des réservations');
    throw err;
  }
}
