// Serveur démarré dans un autre terminal, puis : node --test
import { test, before } from 'node:test';
import assert from 'node:assert/strict';

const base = 'http://localhost:3000/api';
const account = { nom: 'Test', email: `test${Date.now()}@biblio.ma`, password: 'motdepasse123' };
let token;

async function call(method, path, body, auth) {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(auth && { Authorization: `Bearer ${auth}` }) },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
}

before(async () => {
  assert.equal((await call('POST', '/auth/register', { ...account, role: 'admin' })).status, 201);
  const login = await call('POST', '/auth/login', account);
  assert.equal(login.data.user.role, 'user'); // on ne peut pas s'inscrire admin
  token = login.data.token;
});

test('400 : inscription invalide', async () => {
  assert.equal((await call('POST', '/auth/register', {})).status, 400);
});

test('409 : email déjà utilisé', async () => {
  assert.equal((await call('POST', '/auth/register', account)).status, 409);
});

test('401 : sans token ou token faux', async () => {
  assert.equal((await call('GET', '/books')).status, 401);
  assert.equal((await call('GET', '/books', undefined, 'faux')).status, 401);
});

test('403 : un utilisateur ne modifie pas les livres', async () => {
  for (const [method, path] of [['POST', '/books'], ['PUT', '/books/1'], ['DELETE', '/books/1']]) {
    assert.equal((await call(method, path, {}, token)).status, 403, `${method} ${path}`);
  }
});

test('200, 400 et 404 sur les livres', async () => {
  assert.equal((await call('GET', '/books', undefined, token)).status, 200);
  assert.equal((await call('GET', '/books/abc', undefined, token)).status, 400);
  assert.equal((await call('GET', '/books/999999', undefined, token)).status, 404);
});
