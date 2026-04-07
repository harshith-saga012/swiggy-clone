import type { Request, Response } from 'express';
import { assignDeliveryPartner, listAvailableDeliveryOrders, updateOrderStatus } from '../services/order.service.js';

export async function getAvailableOrdersController(request: Request, response: Response) {
  return response.json(await listAvailableDeliveryOrders());
}

export async function acceptDeliveryController(request: Request, response: Response) {
  if (!request.user) {
    return response.status(401).json({ message: 'Authentication required' });
  }

  const orderId = typeof request.params.orderId === 'string' ? request.params.orderId : undefined;

  if (!orderId) {
    return response.status(400).json({ message: 'orderId is required' });
  }

  return response.json(await assignDeliveryPartner(orderId, request.user.id));
}

export async function updateDeliveryStatusController(request: Request, response: Response) {
  const { status } = request.body as { status?: 'picked' | 'delivered' };
  const orderId = typeof request.params.orderId === 'string' ? request.params.orderId : undefined;

  if (!orderId || !status) {
    return response.status(400).json({ message: 'status is required' });
  }

  return response.json(await updateOrderStatus(orderId, status));
}
