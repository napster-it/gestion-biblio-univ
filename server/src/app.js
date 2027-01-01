import express from 'express';
import path from 'node:path';
import { authRoutes } from './routes/authRoutes.js';
import { bookRoutes } from './routes/bookRoutes.js';
import { loanRoutes } from './routes/loanRoutes.js';
import { notFound, errorHandler } from './middlewares/errors.js';

const app = express();
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, '../../client')));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/loans', loanRoutes);

app.use('/api', notFound);
app.use(errorHandler);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));
