import {
  FoodCategoryName,
  OrderRecord,
  PaymentMethod,
  SavedAddress,
  UserProfile,
} from '../shared/types';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'X-Requested-With': 'dopomomo-client',
    ...(options.headers as Record<string, string> | undefined),
  };
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(url, {
    ...options,
    headers,
    credentials: 'include',
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const api = {
  getMe: () => request<{ user: UserProfile | null }>('/api/auth/me'),
  signup: (payload: { name: string; email: string; password: string }) =>
    request<{ user: UserProfile }>('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload: { email: string; password: string }) =>
    request<{ user: UserProfile }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  logout: () =>
    request<{ ok: boolean }>('/api/auth/logout', {
      method: 'POST',
      body: JSON.stringify({}),
    }),
  forgotPassword: (email: string) =>
    request<{ message: string; simulatedCode: string }>(
      '/api/auth/forgot-password',
      {
        method: 'POST',
        body: JSON.stringify({ email }),
      }
    ),
  resetPassword: (payload: { email: string; code: string; newPassword: string }) =>
    request<{ message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateProfile: (payload: {
    name: string;
    phone: string;
    favoriteCuisine: FoodCategoryName;
  }) =>
    request<{ user: UserProfile }>('/api/profile', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  addAddress: (payload: Omit<SavedAddress, 'id' | 'coords'>) =>
    request<{ user: UserProfile }>('/api/addresses', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  deleteAddress: (id: string) =>
    request<{ user: UserProfile }>(`/api/addresses/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  claimDailyBonus: () =>
    request<{ profile: UserProfile; claimed: boolean; message: string }>(
      '/api/wallet/daily-bonus',
      { method: 'POST', body: JSON.stringify({}) }
    ),
  resetWallet: () =>
    request<{ user: UserProfile }>('/api/wallet/reset', {
      method: 'POST',
      body: JSON.stringify({}),
    }),
  placeOrder: (payload: {
    restaurantId: string;
    items: {
      itemId: string;
      quantity: number;
      selectedCustomizations: {
        groupTitle: string;
        optionLabel: string;
        priceDelta: number;
      }[];
    }[];
    couponCode?: string | null;
    paymentMethod: PaymentMethod;
    address: SavedAddress;
    deliveryInstructions: string;
  }) =>
    request<{
      user: UserProfile;
      order: OrderRecord;
      newlyUnlockedIds: string[];
    }>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  completeOrder: (orderId: string) =>
    request<{ user: UserProfile }>(
      `/api/orders/${encodeURIComponent(orderId)}/complete`,
      { method: 'POST', body: JSON.stringify({}) }
    ),
};
