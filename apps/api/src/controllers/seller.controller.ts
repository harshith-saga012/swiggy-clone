import type { Request, Response } from 'express';
import { addProduct, listMyRestaurants } from '../services/restaurant.service.js';
import { listRestaurantOrders, updateOrderStatus } from '../services/order.service.js';

export async function addProductController(request: Request, response: Response) {
  if (!request.user) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  const { restaurantId, name, price, description } = request.body as {
    restaurantId?: string;
    name?: string;
    price?: number;
    description?: string;
  };

  if (!restaurantId || !name || typeof price !== 'number') {
    return response.status(400).json({ message: 'restaurantId, name, and price are required' });
  }

  return response.status(201).json(
    await addProduct({
      restaurantId,
      name,
      price,
      description: description ?? '',
      isAvailable: true
    })
  );
}

export async function getRestaurantOrdersController(request: Request, response: Response) {
  if (!request.user) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  const restaurantId = typeof request.query.restaurantId === 'string' ? request.query.restaurantId : undefined;

  if (!restaurantId) {
    return response.status(400).json({ message: 'restaurantId query parameter is required' });
  }

  return response.json(await listRestaurantOrders(restaurantId));
}

export async function getMyRestaurantsController(request: Request, response: Response) {
  if (!request.user) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  return response.json(await listMyRestaurants(request.user.id));
}

export async function updateSellerOrderStatusController(request: Request, response: Response) {
  const { status } = request.body as { status?: 'accepted' | 'rejected' | 'preparing' | 'ready' };
  const orderId = typeof request.params.orderId === 'string' ? request.params.orderId : undefined;

  if (!orderId || !status) {
    return response.status(400).json({ message: 'status is required' });
  }

  return response.json(await updateOrderStatus(orderId, status));
}
