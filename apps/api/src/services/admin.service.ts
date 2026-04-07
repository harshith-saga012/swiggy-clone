import { listRestaurants as listPersistedRestaurants, updateRestaurantCommission } from '../repositories/catalog.repository.js';
import { listUsers as listPersistedUsers } from '../repositories/identity.repository.js';

export async function listUsers() {
  return listPersistedUsers();
}

export async function listRestaurantsForAdmin() {
  return listPersistedRestaurants();
}

export async function updateCommission(restaurantId: string, commissionRate: number) {
  const restaurant = await updateRestaurantCommission(restaurantId, commissionRate);

  if (!restaurant) {
    throw new Error('Restaurant not found');
  }
  return restaurant;
}
