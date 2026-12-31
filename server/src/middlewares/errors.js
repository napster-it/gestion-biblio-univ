export function notFound(req, res) {
  res.status(404).json({ error: { code: 404, message: 'Route introuvable' } });
}

export function errorHandler(err, req, res, next) {
  const code = err.status ?? 500;
  if (code === 500) console.error(err);
  const message = code === 500 ? 'Erreur serveur' : err.message;
  res.status(code).json({ error: { code, message } });
}
