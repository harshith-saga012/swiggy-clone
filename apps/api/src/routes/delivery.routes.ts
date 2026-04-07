import { Router } from 'express';
import { authRequired, requireRole } from '../middleware/auth.js';
import { acceptDeliveryController, getAvailableOrdersController, updateDeliveryStatusController } from '../controllers/delivery.controller.js';

export const deliveryRouter = Router();

deliveryRouter.get('/available-orders', authRequired, requireRole('delivery'), getAvailableOrdersController);
deliveryRouter.patch('/orders/:orderId/accept', authRequired, requireRole('delivery'), acceptDeliveryController);
deliveryRouter.patch('/orders/:orderId/status', authRequired, requireRole('delivery'), updateDeliveryStatusController);
