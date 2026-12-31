import jwt from 'jsonwebtoken';
import { HttpError } from '../utils/httpError.js';

// Vérifie le token et remplit req.user = { id, role }
export function requireAuth(req, res, next) {
  const [type, token] = (req.headers.authorization ?? '').split(' ');
  if (type !== 'Bearer' || !token) throw new HttpError(401, 'Connexion requise');
  try {
    const { id, role } = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id, role };
  } catch {
    throw new HttpError(401, 'Session invalide ou expirée');
  }
  next();
}

// Après requireAuth : requireRole('admin')
export const requireRole = (role) => (req, res, next) => {
  if (req.user.role !== role) throw new HttpError(403, 'Accès refusé');
  next();
};
