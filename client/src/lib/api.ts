const configuredApiUrl =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:5000';
const API_ORIGIN = configuredApiUrl
  .trim()
  .replace(/\/+$/, '')
  .replace(/\/api\/v1$/i, '');
const API_URL = `${API_ORIGIN}/api/v1`;

export interface ApiResult<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  photo?: string;
  role: 'customer' | 'operator' | 'admin';
  branch?: string | { _id: string; code: string; name: string; district: string } | null;
  status: 'active' | 'suspended' | 'deactivated';
}

export interface Branch {
  _id: string;
  code: string;
  name: string;
  district: string;
  division: string;
  address: string;
  area: string;
  active: boolean;
}

export type ParcelStatus =
  | 'booked'
  | 'received_at_origin'
  | 'in_transit'
  | 'received_at_destination'
  | 'out_for_delivery'
  | 'delivered'
  | 'failed'
  | 'cancelled';

export interface StatusEntry {
  status: ParcelStatus;
  branch?: { code: string; name: string; area: string } | null;
  by?: { name: string; role: string } | null;
  note?: string;
  at: string;
}

export interface Parcel {
  _id: string;
  trackingId: string;
  sender: { _id: string; name: string; email: string; phone: string };
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  originBranch: Branch;
  destinationBranch: Branch;
  weight: number;
  description: string;
  paymentType: 'prepaid' | 'cod';
  productAmount: number;
  deliveryCharge: number;
  status: ParcelStatus;
  statusHistory: StatusEntry[];
  codCollected: number;
  estimatedDeliveryDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  _id: string;
  parcel: { _id: string; trackingId: string; status: ParcelStatus; paymentType: string } | string;
  user: { _id: string; name: string; email: string } | string;
  gateway: 'sslcommerz' | 'cash';
  tranId: string;
  amount: number;
  status: 'pending' | 'paid' | 'failed' | 'cancelled';
  paidAt?: string;
  createdAt: string;
}

export interface PublicTracking {
  trackingId: string;
  status: ParcelStatus;
  bookedAt: string;
  estimatedDeliveryDate?: string;
  origin: { code: string; name: string; district: string; area: string };
  destination: { code: string; name: string; district: string; area: string };
  currentBranch: { code: string; name: string; area: string };
  history: { status: ParcelStatus; at: string; branch: { code: string; name: string; area: string } | null; note?: string }[];
}

export const STATUS_LABELS: Record<ParcelStatus, string> = {
  booked: 'Booked',
  received_at_origin: 'Received at origin',
  in_transit: 'In transit',
  received_at_destination: 'Received at destination',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  failed: 'Delivery failed',
  cancelled: 'Cancelled',
};

export const STATUS_ORDER: ParcelStatus[] = [
  'booked',
  'received_at_origin',
  'in_transit',
  'received_at_destination',
  'out_for_delivery',
  'delivered',
];

export function getToken(): string | null {
  return localStorage.getItem('parcelpro_token');
}

export function setToken(token: string | null) {
  if (token) localStorage.setItem('parcelpro_token', token);
  else localStorage.removeItem('parcelpro_token');
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const normalizedPath = path.replace(/^\/+/, '');
  const res = await fetch(`${API_URL}/${normalizedPath}`, { ...options, headers });
  const json = (await res.json().catch(() => ({}))) as ApiResult<T> & {
    message?: string;
  };
  if (!res.ok || json.success === false) {
    throw new Error(json.message || `Request failed (${res.status})`);
  }
  return json.data;
}

export const api = {
  get: <T,>(path: string) => request<T>(path),
  post: <T,>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: JSON.stringify(body ?? {}) }),
  patch: <T,>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PATCH', body: JSON.stringify(body ?? {}) }),
  del: <T,>(path: string) => request<T>(path, { method: 'DELETE' }),
};
