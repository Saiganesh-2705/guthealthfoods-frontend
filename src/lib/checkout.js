import { CHECKOUT_CONFIG } from './config';

export const INDIAN_STATES = [
  'Tamil Nadu',
  'Puducherry',
  'Karnataka',
  'Kerala',
  'Andhra Pradesh',
  'Telangana',
  'Maharashtra',
  'Delhi',
  'Gujarat',
  'Rajasthan',
  'West Bengal',
  'Uttar Pradesh',
  'Madhya Pradesh',
  'Odisha',
  'Punjab',
  'Haryana',
  'Bihar',
  'Assam',
  'Goa',
  'Other',
];

// Parses weights like "20g (1 laddu)", "100g", "500 gm", "1 kg" into grams.
export function parseWeightGrams(label = '') {
  const s = String(label).toLowerCase();
  const kg = s.match(/([\d.]+)\s*kg/);
  if (kg) return Math.round(parseFloat(kg[1]) * 1000);
  const g = s.match(/([\d.]+)\s*(?:gm|g)\b/);
  if (g) return Math.round(parseFloat(g[1]));
  return 100;
}

export function detectStateFromPincode(pin = '') {
  const p = String(pin).replace(/\D/g, '');
  if (p.length < 2) return '';
  const two = parseInt(p.slice(0, 2), 10);
  const three = p.length >= 3 ? parseInt(p.slice(0, 3), 10) : null;
  if (three === 605) return 'Puducherry';
  if (two >= 60 && two <= 64) return 'Tamil Nadu';
  if (two >= 56 && two <= 59) return 'Karnataka';
  if (two >= 67 && two <= 69) return 'Kerala';
  if (two === 50) return 'Telangana';
  if (two >= 51 && two <= 53) return 'Andhra Pradesh';
  if (two >= 40 && two <= 44) return 'Maharashtra';
  if (two === 11) return 'Delhi';
  if (two >= 36 && two <= 39) return 'Gujarat';
  if (two >= 30 && two <= 34) return 'Rajasthan';
  if (two >= 70 && two <= 74) return 'West Bengal';
  if (two >= 20 && two <= 28) return 'Uttar Pradesh';
  return '';
}

// Calculates Subtotal, Weight, GST (5%), Pincode-based Delivery Charge, and Grand Total.
export function calcOrderTotals(items = [], pincode = '') {
  const subtotal = items.reduce((sum, i) => sum + Number(i.price || 0) * Number(i.quantity || 1), 0);
  const totalGrams = items.reduce(
    (sum, i) => sum + parseWeightGrams(i.variantLabel) * Number(i.quantity || 1),
    0
  );
  const totalWeightKg = Number((totalGrams / 1000).toFixed(2));
  const gst = Math.round(subtotal * CHECKOUT_CONFIG.gstRate);

  const cleanPin = String(pincode || '').replace(/\D/g, '');
  const state = detectStateFromPincode(cleanPin);

  let zone = 'Estimated';
  let baseRate = 50;
  let extraPer500 = 20;

  if (state === 'Tamil Nadu' || state === 'Puducherry') {
    zone = 'Tamil Nadu';
    baseRate = 40;
    extraPer500 = 15;
  } else if (['Karnataka', 'Kerala', 'Andhra Pradesh', 'Telangana'].includes(state)) {
    zone = 'South India';
    baseRate = 60;
    extraPer500 = 20;
  } else if (cleanPin.length === 6) {
    zone = 'Rest of India';
    baseRate = 80;
    extraPer500 = 25;
  }

  const slabs = Math.max(0, Math.ceil(totalGrams / 500) - 1);
  const rawDelivery = totalGrams > 0 ? baseRate + slabs * extraPer500 : 0;
  const qualifiesFree = subtotal >= CHECKOUT_CONFIG.freeShippingThreshold && subtotal > 0;
  const deliveryCharge = qualifiesFree ? 0 : rawDelivery;
  const freeShippingRemaining = Math.max(0, CHECKOUT_CONFIG.freeShippingThreshold - subtotal);
  const total = subtotal + gst + deliveryCharge;

  return {
    subtotal,
    totalGrams,
    totalWeightKg,
    gst,
    deliveryCharge,
    qualifiesFree,
    freeShippingRemaining,
    zone,
    total,
  };
}

export function buildUpiUri({ amount, orderRef = 'ORDER' }) {
  if (!CHECKOUT_CONFIG.upiId) return '';
  const params = new URLSearchParams({
    pa: CHECKOUT_CONFIG.upiId,
    pn: 'Gut Health Foods',
    am: String(Math.round(amount)),
    cu: 'INR',
    tn: `Gut Health Foods ${orderRef}`,
  });
  return `upi://pay?${params.toString()}`;
}

export function makeLocalOrderId() {
  const d = new Date();
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `GHF-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
}
