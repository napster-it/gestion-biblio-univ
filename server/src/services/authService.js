import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import * as users from '../models/userModel.js';
import { HttpError } from '../utils/httpError.js';

const text = (v) => (typeof v === 'string' ? v.trim() : '');

export async function register(body, role = 'user') {
  const nom = text(body.nom);
  const email = text(body.email).toLowerCase();
  const password = typeof body.password === 'string' ? body.password : '';

  if (!nom || nom.length > 100) throw new HttpError(400, 'Nom obligatoire (100 caractères au maximum)');
  if (email.length > 190 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, 'Email invalide');
  if (password.length < 8 || Buffer.byteLength(password) > 72) throw new HttpError(400, 'Mot de passe : 8 à 72 caractères');

  const passwordHash = await bcrypt.hash(password, 10);
  try {
    return await users.create({ nom, email, passwordHash, role });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') throw new HttpError(409, 'Cet email est déjà utilisé');
    throw err;
  }
}

export async function login(body) {
  const user = await users.findByEmail(text(body.email).toLowerCase());
  const ok = user && (await bcrypt.compare(String(body.password ?? ''), user.password_hash));
  if (!ok) throw new HttpError(401, 'Email ou mot de passe incorrect');

  const { id, nom, email, role } = user;
  const token = jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '2h' });
  return { token, user: { id, nom, email, role } };
}
