import { api } from './api.js';
import { formatDate, penaltyText } from './loans.js';

const rows = document.querySelector('#loans');
const message = document.querySelector('#message');

function actionButton(text, path) {
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: text });
  button.addEventListener('click', async () => {
    button.disabled = true;
    message.textContent = '';
    try {
      await api(path, undefined, 'PUT');
      await load();
    } catch (err) {
      message.textContent = err.message;
      button.disabled = false;
    }
  });
  return button;
}

async function load() {
  const loans = await api('/loans');
  rows.replaceChildren();
  if (!loans.length) message.textContent = 'Aucun prêt pour le moment.';
  for (const loan of loans) {
    const tr = rows.insertRow();
    for (const value of [
      loan.utilisateur,
      loan.titre,
      formatDate(loan.datePrevue),
      loan.dateRetour ? `Rendu le ${formatDate(loan.dateRetour)}` : 'En cours',
      penaltyText(loan),
    ]) {
      tr.insertCell().textContent = value;
    }
    const cell = tr.insertCell();
    if (!loan.dateRetour) cell.append(actionButton('Valider le retour', `/loans/${loan.id}/return`));
    else if (Number(loan.penalite) && !loan.penalitePayee) cell.append(actionButton('Encaisser', `/loans/${loan.id}/pay`));
  }
}

load().catch((err) => (message.textContent = err.message));