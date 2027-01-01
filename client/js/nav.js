import { api, logout } from './api.js';

// Sur chaque page protégée : <nav></nav> + ce script
try {
  const user = await api('/auth/me');
  const nav = document.querySelector('nav');
  const link = (text, href) => Object.assign(document.createElement('a'), { textContent: text, href });
  nav.append(link('Accueil', '/'));
  nav.append(link('Catalogue', '/pages/books.html'));
  if (user.role === 'admin') nav.append(link('Gérer les livres', '/pages/admin-books.html'));
  nav.append(link('Mes prêts', '/pages/loans.html'));
  if (user.role === 'admin') nav.append(link('Gérer les prêts', '/pages/admin-loans.html'));
  // Ajoutez vos liens ici
  const out = Object.assign(document.createElement('button'), { textContent: 'Se déconnecter', onclick: logout });
  nav.append(out);
  const hello = document.querySelector('#hello');
  if (hello) hello.textContent = `Bonjour ${user.nom}`;
} catch {
  logout();
}