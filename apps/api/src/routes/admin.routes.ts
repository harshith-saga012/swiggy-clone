import { Router } from 'express';
import { authRequired, requireRole } from '../middleware/auth.js';
import { getRestaurantsController, getUsersController, patchCommissionController } from '../controllers/admin.controller.js';

export const adminRouter = Router();

adminRouter.get('/users', authRequired, requireRole('admin'), getUsersController);
adminRouter.get('/restaurants', authRequired, requireRole('admin'), getRestaurantsController);
adminRouter.patch('/commission', authRequired, requireRole('admin'), patchCommissionController);
