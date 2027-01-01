import { api } from './api.js';
import { formatDate, penaltyText } from './loans.js';

const rows = document.querySelector('#loans');
const message = document.querySelector('#message');

try {
  const loans = await api('/loans/me');
  if (!loans.length) message.textContent = 'Aucun prêt pour le moment.';
  for (const loan of loans) {
    const tr = rows.insertRow();
    for (const value of [
      loan.titre,
      loan.auteur,
      formatDate(loan.dateEmprunt),
      formatDate(loan.datePrevue),
      loan.dateRetour ? `Rendu le ${formatDate(loan.dateRetour)}` : 'En cours',
      penaltyText(loan),
    ]) {
      tr.insertCell().textContent = value;
    }
  }
} catch (err) {
  message.textContent = err.message;
}