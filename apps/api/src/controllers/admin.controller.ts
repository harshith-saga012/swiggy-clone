import type { Request, Response } from 'express';
import { listRestaurantsForAdmin, listUsers, updateCommission } from '../services/admin.service.js';

export async function getUsersController(request: Request, response: Response) {
  return response.json(await listUsers());
}

export async function getRestaurantsController(request: Request, response: Response) {
  return response.json(await listRestaurantsForAdmin());
}

export async function patchCommissionController(request: Request, response: Response) {
  const { restaurantId, commissionRate } = request.body as { restaurantId?: string; commissionRate?: number };

  if (!restaurantId || typeof commissionRate !== 'number') {
    return response.status(400).json({ message: 'restaurantId and commissionRate are required' });
  }

  try {
    return response.json(await updateCommission(restaurantId, commissionRate));
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update commission';
    return response.status(400).json({ message });
  }
}
