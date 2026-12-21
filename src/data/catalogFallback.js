// Fallback catalog mirroring server/seed.js (with Broken Cashew wording).
// Used automatically whenever the backend API is unreachable (e.g. before VITE_API_URL is set on Vercel),
// so shoppers can still browse standing pouches, add to cart, and order on WhatsApp.
const NO_OIL = 'Oil-free';
const NO_FRY = 'No deep fry';
const NO_SUGAR = 'No added sugar';

const slugify = (s) =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const RAW = [
  {
    name: 'Pepper Cashew & Pumpkin Seed',
    category: 'roasted',
    tagline: 'High-protein crunch, roasted dry.',
    description:
      'Broken cashews and pumpkin seeds dry-roasted with a pinch of black pepper. Crunchy, protein-rich and made without a drop of oil.',
    ingredients: ['Broken Cashew', 'Pumpkin Seeds', 'Black Pepper', 'Rock Salt'],
    badges: [NO_OIL, NO_FRY, 'High protein'],
    highlights: ['High in plant protein', 'Magnesium & zinc from pumpkin seeds', 'Oil-free roasted crunch'],
    variants: [
      { _id: 'p1-100', label: '100g', price: 160, stock: 50 },
      { _id: 'p1-200', label: '200g', price: 310, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Spicy Nuts and Seeds Mix',
    category: 'roasted',
    tagline: 'Five nuts & seeds, one spicy handful.',
    description:
      'A hearty ready-to-eat mixture of peanut, almond, sunflower and pumpkin seeds with sweet raisins and warm spices. Roasted, never fried.',
    ingredients: ['Peanut', 'Almond', 'Sunflower Seeds', 'Pumpkin Seeds', 'Raisin', 'Spices'],
    badges: [NO_OIL, NO_FRY],
    highlights: ['Healthy fats & fibre', 'Vitamin E from almonds & sunflower seeds', 'Perfect desk-drawer snack'],
    variants: [
      { _id: 'p2-100', label: '100g', price: 130, stock: 50 },
      { _id: 'p2-200', label: '200g', price: 250, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Roasted Pepper Cashew',
    category: 'roasted',
    tagline: 'Dry-roasted with black pepper. Zero oil.',
    description:
      'Broken cashews dry-roasted with freshly ground black pepper. Buttery, peppery and completely oil-free.',
    ingredients: ['Broken Cashew', 'Black Pepper', 'Rock Salt'],
    badges: [NO_OIL, NO_FRY],
    highlights: ['Heart-friendly fats', 'Copper & magnesium', 'Zero oil'],
    variants: [
      { _id: 'p3-100', label: '100g', price: 170, stock: 50 },
      { _id: 'p3-200', label: '200g', price: 330, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Roasted Peanut',
    category: 'roasted',
    tagline: 'Simple, honest, dry-roasted.',
    description: 'Classic peanuts, slow dry-roasted until golden. No oil, no frying, just crunch.',
    ingredients: ['Peanut', 'Rock Salt'],
    badges: [NO_OIL, NO_FRY, 'High protein'],
    highlights: ['Plant protein', 'Niacin & folate', 'Budget-friendly everyday snack'],
    variants: [
      { _id: 'p4-100', label: '100g', price: 55, stock: 50 },
      { _id: 'p4-200', label: '200g', price: 100, stock: 50 },
    ],
  },
  {
    name: 'Peanut Ball and Seeds Laddu',
    category: 'laddu',
    tagline: 'Naturally sweetened with dates.',
    description:
      'Soft laddus rolled from peanut, almond, seeds and dates. Sweetness comes only from dates and raisins. No sugar, no jaggery.',
    ingredients: ['Peanut', 'Almond', 'Sunflower Seed', 'Flax Seed', 'Raisin', 'Dates'],
    badges: [NO_SUGAR, NO_OIL],
    highlights: ['Naturally sweetened', 'Omega-3 from flax seeds', 'Energy-dense and filling'],
    variants: [
      { _id: 'p5-100', label: '100g', price: 110, stock: 50 },
      { _id: 'p5-200', label: '200g', price: 220, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Greengram Laddu',
    category: 'laddu',
    tagline: 'Moong goodness in a 20g bite.',
    description:
      'Soft laddus made with greengram, almonds, flax seeds, raisins and dates. Each laddu is 20g, so pick one to try or a pack to share.',
    ingredients: ['Greengram', 'Almond', 'Flax Seed', 'Raisin', 'Dates'],
    badges: [NO_SUGAR, NO_OIL],
    highlights: ['Plant protein from moong', 'Fibre-rich', 'Gentle on the gut'],
    variants: [
      { _id: 'p6-20', label: '20g (1 laddu)', price: 25, stock: 50 },
      { _id: 'p6-100', label: '100g (5 laddus)', price: 115, stock: 50 },
      { _id: 'p6-200', label: '200g (10 laddus)', price: 220, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Flax Seed Laddu',
    category: 'laddu',
    tagline: 'Omega-3 laddus, no sugar.',
    description:
      'Flax seeds and roasted gram bound with dates and almonds into a wholesome laddu. No added sugar.',
    ingredients: ['Flax Seed', 'Roasted Gram', 'Almond', 'Dates', 'Raisin'],
    badges: [NO_SUGAR, NO_OIL],
    highlights: ['Rich in omega-3 (ALA)', 'High fibre for digestion', 'Naturally sweet'],
    variants: [
      { _id: 'p7-100', label: '100g', price: 120, stock: 50 },
      { _id: 'p7-200', label: '200g', price: 230, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Sprouted Dry Green Gram Mixture',
    category: 'sprouted',
    tagline: 'Sprouted first, then dry-roasted.',
    description:
      'Green gram is sprouted for easier digestion, then dry-roasted with almonds, raisins and light spices for a light, crunchy mixture.',
    ingredients: ['Sprouted Green Gram', 'Almond', 'Raisin', 'Spices'],
    badges: ['Sprouted', NO_OIL, NO_FRY],
    highlights: ['Sprouting boosts digestibility', 'Light on the stomach', 'Protein and fibre'],
    variants: [
      { _id: 'p8-100', label: '100g', price: 100, stock: 50 },
      { _id: 'p8-200', label: '200g', price: 195, stock: 50 },
    ],
    featured: true,
  },
  {
    name: 'Flaxseed & Raisin Mix',
    category: 'roasted',
    tagline: 'Fibre, healthy fats and antioxidants.',
    description:
      'Rich in fibre, healthy fats and natural antioxidants. Just roasted flax seeds and juicy raisins, a simple gut-friendly combo.',
    ingredients: ['Flax Seeds', 'Raisins'],
    badges: [NO_OIL, 'Gut friendly'],
    highlights: ['Rich in fibre', 'Healthy omega-3 fats', 'Natural antioxidants'],
    variants: [
      { _id: 'p9-100', label: '100g', price: 115, stock: 50 },
      { _id: 'p9-200', label: '200g', price: 220, stock: 50 },
    ],
    featured: true,
  },
];

export const CATALOG_FALLBACK = RAW.map((p) => ({
  ...p,
  _id: slugify(p.name),
  slug: slugify(p.name),
}));
