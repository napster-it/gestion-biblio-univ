import * as books from '../services/bookService.js';

export async function list(req, res) {
  res.json(await books.list(req.query.q));
}

export async function getOne(req, res) {
  res.json(await books.getOne(req.params.id));
}

export async function qr(req, res) {
  res.json(await books.qrCode(req.params.id, `${req.protocol}://${req.get('host')}`));
}

export async function create(req, res) {
  res.status(201).json(await books.create(req.body ?? {}));
}

export async function update(req, res) {
  res.json(await books.update(req.params.id, req.body ?? {}));
}

export async function remove(req, res) {
  await books.remove(req.params.id);
  res.json({ message: 'Livre supprimé' });
}
