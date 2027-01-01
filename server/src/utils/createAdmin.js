// Usage : npm run admin -- email motdepasse
import { register } from '../services/authService.js';
import { db } from '../config/db.js';

const [email, password] = process.argv.slice(2);
try {
  await register({ nom: 'Admin', email, password }, 'admin');
  console.log('Admin créé');
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}
await db.end();
