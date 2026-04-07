export interface AdminSession {
  user: {
    id: string;
    name: string;
    phone: string;
    role: 'customer' | 'seller' | 'delivery' | 'admin';
    isApproved: boolean;
  };
  token: string;
}

import { API_BASE_URL } from './config.js';

async function request<T>(path: string, options: RequestInit = {}, token?: string): Promise<T> {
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

export function sendOtp(phone: string) {
  return request<{ phone: string; otp: string; message: string }>('/auth/send-otp', {
    method: 'POST',
    body: JSON.stringify({ phone })
  });
}

export function verifyOtp(phone: string, otp: string) {
  return request<AdminSession>('/auth/verify-otp', {
    method: 'POST',
    body: JSON.stringify({ phone, otp, role: 'admin' })
  });
}

export function fetchUsers(token: string) {
  return request<Array<{ id: string; name: string; phone: string; role: string; isApproved: boolean }>>('/admin/users', {
    method: 'GET'
  }, token);
}

export function fetchRestaurants(token: string) {
  return request<Array<{ id: string; name: string; cuisine: string; commissionRate: number; isApproved: boolean }>>('/admin/restaurants', {
    method: 'GET'
  }, token);
}

export function updateCommission(restaurantId: string, commissionRate: number, token: string) {
  return request('/admin/commission', {
    method: 'PATCH',
    body: JSON.stringify({ restaurantId, commissionRate })
  }, token);
}