import { randomUUID } from 'node:crypto';

export type Role = 'customer' | 'seller' | 'delivery' | 'admin';
export type OrderStatus = 'placed' | 'accepted' | 'rejected' | 'preparing' | 'ready' | 'picked' | 'delivered' | 'cancelled';
export type PaymentMethod = 'cod' | 'online';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface User {
  id: string;
  name: string;
  phone: string;
  role: Role;
  isApproved: boolean;
}

export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  cuisine: string;
  address: string;
  commissionRate: number;
  isApproved: boolean;
}

export interface Product {
  id: string;
  restaurantId: string;
  name: string;
  price: number;
  description: string;
  isAvailable: boolean;
}

export interface OrderItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  restaurantId: string;
  deliveryPartnerId?: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  commissionAmount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

export interface OtpSession {
  phone: string;
  otp: string;
  expiresAt: number;
}

export interface RealtimePayload {
  channel: string;
  data: unknown;
}

export const users: User[] = [
  {
    id: randomUUID(),
    name: 'Admin',
    phone: '9999999999',
    role: 'admin',
    isApproved: true
  }
];

export const restaurants: Restaurant[] = [];
export const products: Product[] = [];
export const orders: Order[] = [];
export const otpSessions = new Map<string, OtpSession>();
