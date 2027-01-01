import { Router } from 'express';
import * as controller from '../controllers/bookController.js';
import { requireAuth } from '../middlewares/auth.js';

export const bookRoutes = Router();
bookRoutes.get('/', requireAuth, controller.list);
bookRoutes.get('/:id', requireAuth, controller.getOne);