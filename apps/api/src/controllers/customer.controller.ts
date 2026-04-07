import type { Request, Response } from 'express';
import { listMenuByRestaurant, listRestaurants } from '../services/restaurant.service.js';
import { listCustomerOrders, placeOrder } from '../services/order.service.js';

export async function getRestaurantsController(request: Request, response: Response) {
  return response.json(await listRestaurants());
}

export async function getRestaurantMenuController(request: Request, response: Response) {
  const restaurantId = typeof request.params.restaurantId === 'string' ? request.params.restaurantId : undefined;

  if (!restaurantId) {
    return response.status(400).json({ message: 'restaurantId is required' });
  }

  return response.json(await listMenuByRestaurant(restaurantId));
}

export async function placeOrderController(request: Request, response: Response) {
  if (!request.user) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  const { restaurantId, items, paymentMethod } = request.body as {
    restaurantId?: string;
    items?: Array<{ productId: string; quantity: number }>;
    paymentMethod?: 'cod' | 'online';
  };

  if (!restaurantId || !items?.length || !paymentMethod) {
    return response.status(400).json({ message: 'restaurantId, items, and paymentMethod are required' });
  }

  return response.status(201).json(
    await placeOrder({
      customerId: request.user.id,
      restaurantId,
      items,
      paymentMethod
    })
  );
}

export async function getMyOrdersController(request: Request, response: Response) {
  if (!request.user) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  return response.json(await listCustomerOrders(request.user.id));
}
