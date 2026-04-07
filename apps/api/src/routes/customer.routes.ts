import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { getMyOrdersController, getRestaurantMenuController, getRestaurantsController, placeOrderController } from '../controllers/customer.controller.js';

export const customerRouter = Router();

customerRouter.get('/restaurants', getRestaurantsController);
customerRouter.get('/restaurants/:restaurantId/menu', getRestaurantMenuController);
customerRouter.post('/order', authRequired, placeOrderController);
customerRouter.get('/orders/me', authRequired, getMyOrdersController);
