import { API_BASE_URL } from './config';

export interface ApiAuthSession {
  user: {
    id: string;
    name: string;
    phone: string;
    role: 'customer' | 'seller' | 'delivery' | 'admin';
    isApproved: boolean;
  };
  token: string;
}

export async function apiRequest<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers ?? {})
    }
  });

  const payload = (await response.json()) as T & { message?: string };

  if (!response.ok) {
    throw new Error((payload as { message?: string }).message ?? 'Request failed');
  }

  return payload;
}

export async function sendOtp(phone: string) {
  return apiRequest<{ phone: string; otp: string; message: string }>('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ phone })
  });
}

export async function verifyOtp(phone: string, otp: string, role: ApiAuthSession['user']['role']) {
  return apiRequest<ApiAuthSession>('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, otp, role })
  });
}

export async function fetchRestaurants(token: string) {
  return apiRequest<Array<{ id: string; name: string; cuisine: string; address: string; commissionRate: number; isApproved: boolean }>>('/customer/restaurants', {
    method: 'GET'
  }, token);
}

export async function fetchMenu(restaurantId: string, token: string) {
  return apiRequest<Array<{ id: string; restaurantId: string; name: string; price: number; description: string; isAvailable: boolean }>>(`/customer/restaurants/${restaurantId}/menu`, {
    method: 'GET'
  }, token);
}

export async function fetchMyOrders(token: string) {
  return apiRequest<Array<{ id: string; restaurantId: string; status: string; total: number; paymentStatus: string }>>('/customer/orders/me', {
    method: 'GET'
  }, token);
}

export async function fetchSellerOrders(restaurantId: string, token: string) {
  const params = new URLSearchParams({ restaurantId });
  return apiRequest<Array<{ id: string; status: string; total: number; paymentStatus: string }>>(`/seller/orders?${params.toString()}`, {
    method: 'GET'
  }, token);
}

export async function updateSellerOrderStatus(orderId: string, status: string, token: string) {
  return apiRequest(`/seller/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  }, token);
}

export async function fetchDeliveryOrders(token: string) {
  return apiRequest<Array<{ id: string; status: string; total: number }>>('/delivery/available-orders', {
    method: 'GET'
  }, token);
}

export async function acceptDeliveryOrder(orderId: string, token: string) {
  return apiRequest(`/delivery/orders/${orderId}/accept`, {
    method: 'PATCH'
  }, token);
}

export async function updateDeliveryStatus(orderId: string, status: string, token: string) {
  return apiRequest(`/delivery/orders/${orderId}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  }, token);
}

export async function fetchAdminUsers(token: string) {
  return apiRequest<Array<{ id: string; name: string; phone: string; role: string; isApproved: boolean }>>('/admin/users', {
    method: 'GET'
  }, token);
}

export async function fetchAdminRestaurants(token: string) {
  return apiRequest<Array<{ id: string; name: string; cuisine: string; commissionRate: number; isApproved: boolean }>>('/admin/restaurants', {
    method: 'GET'
  }, token);
}

export async function updateCommission(restaurantId: string, commissionRate: number, token: string) {
  return apiRequest('/admin/commission', {
    method: 'PATCH',
    body: JSON.stringify({ restaurantId, commissionRate })
  }, token);
}