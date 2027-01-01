import * as books from '../models/bookModel.js';
import { HttpError } from '../utils/httpError.js';

export async function list(req, res) {
  res.json(await books.findAll());
}

export async function getOne(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) throw new HttpError(400, 'Identifiant invalide');
  const book = await books.findById(id);
  if (!book) throw new HttpError(404, 'Livre introuvable');
  res.json(book);
}