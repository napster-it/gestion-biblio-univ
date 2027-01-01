import { api } from './api.js';

const form = document.querySelector('form');
const message = document.querySelector('#message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = '';
  const fields = Object.fromEntries(new FormData(form));
  try {
    if (fields.nom !== undefined) await api('/auth/register', fields);
    const { token } = await api('/auth/login', fields);
    localStorage.setItem('token', token);
    location.href = '/';
  } catch (err) {
    message.textContent = err.message;
  }
});
