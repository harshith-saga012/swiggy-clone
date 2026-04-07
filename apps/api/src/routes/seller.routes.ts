import { Router } from 'express';
import { authRequired, requireRole } from '../middleware/auth.js';
import { addProductController, getMyRestaurantsController, getRestaurantOrdersController, updateSellerOrderStatusController } from '../controllers/seller.controller.js';

export const sellerRouter = Router();

sellerRouter.post('/product', authRequired, requireRole('seller'), addProductController);
sellerRouter.get('/restaurants/me', authRequired, requireRole('seller'), getMyRestaurantsController);
sellerRouter.get('/orders', authRequired, requireRole('seller'), getRestaurantOrdersController);
sellerRouter.patch('/orders/:orderId/status', authRequired, requireRole('seller'), updateSellerOrderStatusController);
