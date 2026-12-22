// Single source of truth for brand details used across the UI.
export const BRAND = {
  name: 'Gut Health Foods',
  hook: 'Nuts and seeds as ready-to-eat mixtures — without oil and deep fry.',
  whatsappNumber: '919345751785',
  displayPhone: '+91 9345751785',
  whatsappOrderUrl: 'https://wa.me/919345751785',
  whatsappCatalogUrl: 'https://wa.me/c/919345751785',
  email: 'guthealfoods@gmail.com',
  // Replace with the real profile URLs.
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
};

export const CHECKOUT_CONFIG = {
  gstRate: 0.05,
  freeShippingThreshold: 999,
  // Optional payment gateway env vars (never commit secrets to frontend)
  upiId: import.meta.env.VITE_UPI_ID || '',
  razorpayKeyId: import.meta.env.VITE_RAZORPAY_KEY_ID || '',
};

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'roasted', label: 'Roasted Nuts & Mixes' },
  { id: 'laddu', label: 'No-Sugar Laddus' },
  { id: 'sprouted', label: 'Sprouted' },
];

export const API_URL = import.meta.env.VITE_API_URL || '';

export const formatPrice = (n) => `₹${Math.round(Number(n) || 0).toLocaleString('en-IN')}`;
