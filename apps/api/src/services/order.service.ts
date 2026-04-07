import { randomUUID } from 'node:crypto';
import { type Order, type OrderItem, type OrderStatus } from '../data/store.js';
import { createOrder, listOrders, listProducts, updateOrder } from '../repositories/catalog.repository.js';
import { emitRealtimeEvent } from './realtime.service.js';
import { createPaymentOrder } from '../providers/payment.provider.js';

async function calculateSubtotal(items: OrderItem[]) {
  const catalog = await listProducts();
  return items.reduce((total, item) => {
    const product = catalog.find((entry) => entry.id === item.productId);
    return total + (product?.price ?? 0) * item.quantity;
  }, 0);
}

export async function placeOrder(payload: {
  customerId: string;
  restaurantId: string;
  items: OrderItem[];
  paymentMethod: 'cod' | 'online';
}) {
  const subtotal = await calculateSubtotal(payload.items);
  const deliveryFee = subtotal > 500 ? 0 : 30;
  const commissionAmount = Math.round(subtotal * 0.12);

  const order: Order = {
    id: randomUUID(),
    customerId: payload.customerId,
    restaurantId: payload.restaurantId,
    items: payload.items,
    subtotal,
    deliveryFee,
    commissionAmount,
    total: subtotal + deliveryFee,
    paymentMethod: payload.paymentMethod,
    paymentStatus: payload.paymentMethod === 'cod' ? 'pending' : 'paid',
    status: 'placed',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  await createOrder(order);
  emitRealtimeEvent({ channel: 'order:created', data: order });

  if (payload.paymentMethod === 'online') {
    await createPaymentOrder(order.total);
  }
  return order;
}

export async function listCustomerOrders(customerId: string) {
  return (await listOrders()).filter((order) => order.customerId === customerId);
}

export async function listRestaurantOrders(restaurantId: string) {
  return (await listOrders()).filter((order) => order.restaurantId === restaurantId);
}

export async function listAvailableDeliveryOrders() {
  return (await listOrders()).filter((order) => order.status === 'ready');
}

export async function updateOrderStatus(orderId: string, status: OrderStatus) {
  const order = await updateOrder(orderId, { status, updatedAt: new Date().toISOString() });

  if (!order) {
    throw new Error('Order not found');
  }

  emitRealtimeEvent({ channel: 'order:status', data: order });
  return order;
}

export async function assignDeliveryPartner(orderId: string, deliveryPartnerId: string) {
  const order = await updateOrder(orderId, { deliveryPartnerId, updatedAt: new Date().toISOString() });

  if (!order) {
    throw new Error('Order not found');
  }

  emitRealtimeEvent({ channel: 'delivery:assigned', data: order });
  return order;
}
