import mongoose from 'mongoose';
import { OrderModel, ProductModel, RestaurantModel } from '../models/index.js';
import type { Order, Product, Restaurant } from '../data/store.js';

function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

function mapRestaurant(document: { _id: unknown; ownerId: string; name: string; cuisine: string; address: string; commissionRate: number; isApproved: boolean }): Restaurant {
  return {
    id: String(document._id),
    ownerId: document.ownerId,
    name: document.name,
    cuisine: document.cuisine,
    address: document.address,
    commissionRate: document.commissionRate,
    isApproved: document.isApproved
  };
}

function mapProduct(document: { _id: unknown; restaurantId: string; name: string; price: number; description: string; isAvailable: boolean }): Product {
  return {
    id: String(document._id),
    restaurantId: document.restaurantId,
    name: document.name,
    price: document.price,
    description: document.description,
    isAvailable: document.isAvailable
  };
}

function mapOrder(document: {
  _id: unknown;
  customerId: string;
  restaurantId: string;
  deliveryPartnerId?: string;
  items: Array<{ productId: string; quantity: number }>;
  subtotal: number;
  deliveryFee: number;
  commissionAmount: number;
  total: number;
  paymentMethod: 'cod' | 'online';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  status: 'placed' | 'accepted' | 'rejected' | 'preparing' | 'ready' | 'picked' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}): Order {
  return {
    id: String(document._id),
    customerId: document.customerId,
    restaurantId: document.restaurantId,
    deliveryPartnerId: document.deliveryPartnerId,
    items: document.items,
    subtotal: document.subtotal,
    deliveryFee: document.deliveryFee,
    commissionAmount: document.commissionAmount,
    total: document.total,
    paymentMethod: document.paymentMethod,
    paymentStatus: document.paymentStatus,
    status: document.status,
    createdAt: document.createdAt.toISOString(),
    updatedAt: document.updatedAt.toISOString()
  };
}

export async function findRestaurantById(restaurantId: string) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for restaurant data');
  }

  const document = await RestaurantModel.findById(restaurantId).lean();

  if (!document) {
    return undefined;
  }

  return mapRestaurant(document as { _id: unknown; ownerId: string; name: string; cuisine: string; address: string; commissionRate: number; isApproved: boolean });
}

export async function findOrderById(orderId: string) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for order data');
  }

  const document = await OrderModel.findById(orderId).lean();

  if (!document) {
    return undefined;
  }

  return mapOrder(document as never);
}

export async function listRestaurants() {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for restaurant data');
  }

  const documents = await RestaurantModel.find().lean();
  return documents.map((document) => mapRestaurant(document as never));
}

export async function listRestaurantsByOwner(ownerId: string) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for restaurant data');
  }

  const documents = await RestaurantModel.find({ ownerId }).lean();
  return documents.map((document) => mapRestaurant(document as never));
}

export async function createRestaurant(restaurant: Restaurant) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for restaurant data');
  }

  const document = await RestaurantModel.create({
    ownerId: restaurant.ownerId,
    name: restaurant.name,
    cuisine: restaurant.cuisine,
    address: restaurant.address,
    commissionRate: restaurant.commissionRate,
    isApproved: restaurant.isApproved
  });

  return mapRestaurant(document.toObject() as never);
}

export async function listProducts() {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for product data');
  }

  const documents = await ProductModel.find().lean();
  return documents.map((document) => mapProduct(document as never));
}

export async function createProduct(product: Product) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for product data');
  }

  const document = await ProductModel.create({
    restaurantId: product.restaurantId,
    name: product.name,
    price: product.price,
    description: product.description,
    isAvailable: product.isAvailable
  });

  return mapProduct(document.toObject() as never);
}

export async function listOrders() {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for order data');
  }

  const documents = await OrderModel.find().lean();
  return documents.map((document) => mapOrder(document as never));
}

export async function createOrder(order: Order) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for order data');
  }

  const document = await OrderModel.create({
    customerId: order.customerId,
    restaurantId: order.restaurantId,
    deliveryPartnerId: order.deliveryPartnerId,
    items: order.items,
    subtotal: order.subtotal,
    deliveryFee: order.deliveryFee,
    commissionAmount: order.commissionAmount,
    total: order.total,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    status: order.status
  });

  return mapOrder(document.toObject() as never);
}

export async function updateOrder(orderId: string, patch: Partial<Order>) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for order data');
  }

  const document = await OrderModel.findByIdAndUpdate(orderId, patch, { new: true }).lean();

  if (!document) {
    return undefined;
  }

  return mapOrder(document as never);
}

export async function updateRestaurantCommission(restaurantId: string, commissionRate: number) {
  if (!isMongoConnected()) {
    throw new Error('MongoDB connection is required for restaurant data');
  }

  const document = await RestaurantModel.findByIdAndUpdate(restaurantId, { commissionRate }, { new: true }).lean();

  if (!document) {
    return undefined;
  }

  return mapRestaurant(document as never);
}