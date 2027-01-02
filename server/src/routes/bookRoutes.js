import { Router } from 'express';
import * as controller from '../controllers/bookController.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

export const bookRoutes = Router();
const admin = [requireAuth, requireRole('admin')];

bookRoutes.get('/', requireAuth, controller.list);
bookRoutes.get('/:id', requireAuth, controller.getOne);
bookRoutes.get('/:id/qr', requireAuth, controller.qr);
bookRoutes.post('/', admin, controller.create);
bookRoutes.put('/:id', admin, controller.update);
bookRoutes.delete('/:id', admin, controller.remove);
