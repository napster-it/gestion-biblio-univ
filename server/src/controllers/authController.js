import * as auth from '../services/authService.js';
import { findById } from '../models/userModel.js';
import { HttpError } from '../utils/httpError.js';

export async function register(req, res) {
  res.status(201).json(await auth.register(req.body ?? {}));
}

export async function login(req, res) {
  res.json(await auth.login(req.body ?? {}));
}

export async function me(req, res) {
  const user = await findById(req.user.id);
  if (!user) throw new HttpError(401, 'Compte introuvable');
  res.json(user);
}
