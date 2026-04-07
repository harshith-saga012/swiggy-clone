import { randomUUID } from 'node:crypto';
import { type Product, type Restaurant } from '../data/store.js';
import { createProduct as persistProduct, createRestaurant as persistRestaurant, listProducts as persistListProducts, listRestaurants as persistListRestaurants, listRestaurantsByOwner } from '../repositories/catalog.repository.js';

export async function listRestaurants() {
  return persistListRestaurants();
}

export async function createRestaurant(payload: Omit<Restaurant, 'id' | 'commissionRate' | 'isApproved'>) {
  const restaurant: Restaurant = {
    id: randomUUID(),
    commissionRate: 12,
    isApproved: false,
    ...payload
  };

  return persistRestaurant(restaurant);
}

export async function addProduct(payload: Omit<Product, 'id'>) {
  const product: Product = {
    id: randomUUID(),
    ...payload
  };

  return persistProduct(product);
}

export async function listMenuByRestaurant(restaurantId: string) {
  return (await persistListProducts()).filter((product) => product.restaurantId === restaurantId);
}

export async function listMyRestaurants(ownerId: string) {
  return listRestaurantsByOwner(ownerId);
}
