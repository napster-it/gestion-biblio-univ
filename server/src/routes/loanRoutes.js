import { Router } from 'express';
import * as controller from '../controllers/loanController.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

export const loanRoutes = Router();
loanRoutes.use(requireAuth);
loanRoutes.post('/', controller.create);
loanRoutes.get('/me', controller.mine);
loanRoutes.get('/', requireRole('admin'), controller.all);
loanRoutes.put('/:id/return', requireRole('admin'), controller.giveBack);
loanRoutes.put('/:id/pay', requireRole('admin'), controller.pay);