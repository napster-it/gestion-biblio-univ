import * as service from '../services/loanService.js';
import * as loans from '../models/loanModel.js';
import { HttpError } from '../utils/httpError.js';

function positiveId(value) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id <= 0) throw new HttpError(400, 'Identifiant invalide');
  return id;
}

export async function create(req, res) {
  res.status(201).json(await service.borrow(req.user.id, positiveId(req.body?.bookId)));
}

export async function mine(req, res) {
  res.json(await loans.findByUser(req.user.id));
}

export async function all(req, res) {
  res.json(await loans.findAll());
}

export async function giveBack(req, res) {
  res.json(await service.giveBack(positiveId(req.params.id)));
}

export async function pay(req, res) {
  res.json(await service.pay(positiveId(req.params.id)));
}