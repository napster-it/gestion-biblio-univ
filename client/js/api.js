// Appel de l'API avec le token : await api('/books') ; await api('/loans', { bookId: 1 })
export async function api(path, body, method = body ? 'POST' : 'GET') {
  const token = localStorage.getItem('token');
  const res = await fetch('/api' + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error?.message ?? 'Erreur');
  return data;
}

export function logout() {
  localStorage.removeItem('token');
  location.href = '/pages/login.html';
}
