import { API_URL } from './config';

const TOKEN_KEY = 'ghf-admin-token';
export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t) => (t ? localStorage.setItem(TOKEN_KEY, t) : localStorage.removeItem(TOKEN_KEY));

const BASE_URL = (API_URL || '').replace(/\/+$/, '');

// Thin fetch wrapper: JSON in/out, attaches the admin token, throws readable errors.
async function request(path, { method = 'GET', body, auth = false, form } = {}) {
  const headers = {};
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;
  if (body) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE_URL}/api${path}`, {
    method,
    headers,
    body: form || (body ? JSON.stringify(body) : undefined),
  });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const err = new Error(
      `API endpoint returned non-JSON (${res.status}). Check that VITE_API_URL points to your backend server.`
    );
    err.status = res.status;
    throw err;
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  products: () => request('/products'),
  placeOrder: (payload) => request('/orders', { method: 'POST', body: payload }),
  sendContact: (payload) => request('/contact', { method: 'POST', body: payload }),
  subscribe: (email) => request('/subscribers', { method: 'POST', body: { email } }),

  // admin
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  me: () => request('/auth/me', { auth: true }),
  allProducts: () => request('/products/admin/all', { auth: true }),
  createProduct: (p) => request('/products', { method: 'POST', body: p, auth: true }),
  updateProduct: (id, p) => request(`/products/${id}`, { method: 'PUT', body: p, auth: true }),
  deleteProduct: (id) => request(`/products/${id}`, { method: 'DELETE', auth: true }),
  uploadImage: (file) => {
    const form = new FormData();
    form.append('image', file);
    return request('/products/upload', { method: 'POST', form, auth: true });
  },
  messages: () => request('/contact', { auth: true }),
  setMessageHandled: (id, handled) => request(`/contact/${id}`, { method: 'PATCH', body: { handled }, auth: true }),
  orders: () => request('/orders', { auth: true }),
  setOrderStatus: (id, status) => request(`/orders/${id}/status`, { method: 'PATCH', body: { status }, auth: true }),
};

// Product images may be a relative /uploads path (served by the API) or a full URL.
export const imageSrc = (src) => (!src ? '' : src.startsWith('/uploads') ? `${BASE_URL}${src}` : src);
