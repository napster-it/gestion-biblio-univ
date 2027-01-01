import { api } from './api.js';

// Pour le catalogue : card.append(borrowButton(book.id));
export function borrowButton(bookId) {
  const box = document.createElement('span');
  const button = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Emprunter' });
  const message = document.createElement('span');
  message.setAttribute('role', 'status');

  button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      const loan = await api('/loans', { bookId });
      message.textContent = ` Emprunté, à rendre le ${formatDate(loan.datePrevue)}`;
    } catch (err) {
      message.textContent = ` ${err.message}`;
      button.disabled = false;
    }
  });

  box.append(button, message);
  return box;
}

// '2027-01-15' -> '15/01/2027'
export const formatDate = (iso) => iso.split('-').reverse().join('/');

export function penaltyText(loan) {
  const amount = Number(loan.penalite);
  if (!amount) return '-';
  return `${amount} DH (${loan.penalitePayee ? 'payée' : 'impayée'})`;
}