import { Router } from 'express';
import * as controller from '../controllers/authController.js';
import { requireAuth } from '../middlewares/auth.js';

export const authRoutes = Router();
authRoutes.post('/register', controller.register);
authRoutes.post('/login', controller.login);
authRoutes.get('/me', requireAuth, controller.me);
