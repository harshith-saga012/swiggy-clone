import type { Request, Response } from 'express';
import { createPaymentOrder, verifyPaymentSignature } from '../providers/payment.provider.js';

export async function createPaymentOrderController(request: Request, response: Response) {
  const { amount } = request.body as { amount?: number };

  if (typeof amount !== 'number') {
    return response.status(400).json({ message: 'amount is required' });
  }

  return response.json(await createPaymentOrder(amount));
}

export function verifyPaymentController(request: Request, response: Response) {
  const { orderId, paymentId, signature } = request.body as {
    orderId?: string;
    paymentId?: string;
    signature?: string;
  };

  if (!orderId || !paymentId || !signature) {
    return response.status(400).json({ message: 'orderId, paymentId, and signature are required' });
  }

  const result = verifyPaymentSignature({ orderId, paymentId, signature });
  return response.json({ verified: result.verified, provider: result.provider, paymentStatus: result.verified ? 'paid' : 'failed' });
}