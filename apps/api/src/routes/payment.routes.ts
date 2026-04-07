import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createPaymentOrderController, verifyPaymentController } from '../controllers/payment.controller.js';

export const paymentRouter = Router();

paymentRouter.post('/create-order', authRequired, createPaymentOrderController);
paymentRouter.post('/verify', authRequired, verifyPaymentController);