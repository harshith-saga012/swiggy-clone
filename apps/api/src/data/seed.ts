import { randomUUID } from 'node:crypto';
import { type Product, type Restaurant } from './store.js';
import { createProduct, createRestaurant, listRestaurants } from '../repositories/catalog.repository.js';
import { upsertUser } from '../repositories/identity.repository.js';

async function seedRestaurant(payload: Omit<Restaurant, 'id'>) {
  const restaurant: Restaurant = {
    id: randomUUID(),
    ...payload
  };

  return createRestaurant(restaurant);
}

async function seedProduct(payload: Omit<Product, 'id'>) {
  const product: Product = {
    id: randomUUID(),
    ...payload
  };

  return createProduct(product);
}

export async function seedDemoData() {
  const existingRestaurants = await listRestaurants();

  if (existingRestaurants.length > 0) {
    return;
  }

  const seller = {
    id: randomUUID(),
    name: 'Demo Seller',
    phone: '8888888888',
    role: 'seller' as const,
    isApproved: true
  };

  await upsertUser(seller);

  const restaurant = await seedRestaurant({
    ownerId: seller.id,
    name: 'Spice Route Kitchen',
    cuisine: 'North Indian',
    address: 'Koramangala, Bengaluru',
    commissionRate: 12,
    isApproved: true
  });

  const secondRestaurant = await seedRestaurant({
    ownerId: seller.id,
    name: 'Bento Bowl',
    cuisine: 'Asian',
    address: 'Indiranagar, Bengaluru',
    commissionRate: 11,
    isApproved: true
  });

  await seedProduct({
    restaurantId: restaurant.id,
    name: 'Butter Chicken Meal',
    price: 299,
    description: 'Butter chicken with rice and salad',
    isAvailable: true
  });

  await seedProduct({
    restaurantId: restaurant.id,
    name: 'Paneer Tikka Wrap',
    price: 179,
    description: 'Grilled paneer wrap with mint chutney',
    isAvailable: true
  });

  await seedProduct({
    restaurantId: secondRestaurant.id,
    name: 'Teriyaki Rice Bowl',
    price: 249,
    description: 'Rice bowl with vegetables and teriyaki glaze',
    isAvailable: true
  });

  await seedProduct({
    restaurantId: secondRestaurant.id,
    name: 'Crispy Tempura Roll',
    price: 319,
    description: 'Sushi-style roll with tempura crunch',
    isAvailable: true
  });
}
