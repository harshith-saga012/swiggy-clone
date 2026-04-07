import { createHmac } from 'node:crypto';
import Razorpay from 'razorpay';
import { env } from '../config/env.js';

let client: Razorpay | null = null;

function getClient() {
  if (!env.razorpayKeyId || !env.razorpayKeySecret) {
    return null;
  }

  if (!client) {
    client = new Razorpay({
      key_id: env.razorpayKeyId,
      key_secret: env.razorpayKeySecret
    });
  }

  return client;
}

export async function createPaymentOrder(amount: number, currency = 'INR') {
  const razorpay = getClient();

  if (!razorpay) {
    return {
      provider: 'dev',
      id: `dev_order_${Date.now()}`,
      amount,
      currency
    };
  }

  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency,
    receipt: `receipt_${Date.now()}`
  });

  return {
    provider: 'razorpay',
    id: order.id,
    amount: order.amount,
    currency: order.currency
  };
}

export function verifyPaymentSignature(payload: { orderId: string; paymentId: string; signature: string }) {
  if (!env.razorpayKeySecret) {
    return {
      verified: false,
      provider: 'dev'
    };
  }

  const expectedSignature = createHmac('sha256', env.razorpayKeySecret)
    .update(`${payload.orderId}|${payload.paymentId}`)
    .digest('hex');

  return {
    verified: expectedSignature === payload.signature,
    provider: 'razorpay'
  };
}