import { Router } from 'express';
import { authRouter } from './auth.routes.js';
import { customerRouter } from './customer.routes.js';
import { sellerRouter } from './seller.routes.js';
import { deliveryRouter } from './delivery.routes.js';
import { adminRouter } from './admin.routes.js';
import { paymentRouter } from './payment.routes.js';

export const routes = Router();

routes.use('/auth', authRouter);
routes.use('/customer', customerRouter);
routes.use('/seller', sellerRouter);
routes.use('/delivery', deliveryRouter);
routes.use('/admin', adminRouter);
routes.use('/payment', paymentRouter);
