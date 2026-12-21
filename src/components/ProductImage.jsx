import { Nut, Sprout, Cookie } from 'lucide-react';
import { imageSrc } from '../lib/api';

// Built-in HD studio photography mapped by product slug (used whenever no custom photo is uploaded in /admin).
const PRODUCT_PHOTOS = {
  'pepper-cashew-and-pumpkin-seed': '/images/prod-pepper-cashew-pumpkin.jpg',
  'spicy-nuts-and-seeds-mix': '/images/cat-roasted.jpg',
  'roasted-pepper-cashew': '/images/prod-pepper-cashew.jpg',
  'roasted-peanut': '/images/gallery-roasting.jpg',
  'peanut-ball-and-seeds-laddu': '/images/prod-peanut-laddu.jpg',
  'greengram-laddu': '/images/gallery-laddus.jpg',
  'flax-seed-laddu': '/images/cat-laddu.jpg',
  'sprouted-dry-green-gram-mixture': '/images/cat-sprouted.jpg',
  'flaxseed-and-raisin-mix': '/images/cat-seeds.jpg',
};

const CATEGORY_PHOTOS = {
  roasted: '/images/cat-roasted.jpg',
  laddu: '/images/cat-laddu.jpg',
  sprouted: '/images/cat-sprouted.jpg',
};

const FALLBACK = {
  roasted: { Icon: Nut, bg: 'from-gold/30 via-cream-warm to-roast/20' },
  laddu: { Icon: Cookie, bg: 'from-roast/25 via-cream-warm to-gold/30' },
  sprouted: { Icon: Sprout, bg: 'from-forest/25 via-cream-warm to-gold/20' },
};

const toSlug = (s = '') =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Shows uploaded /admin photo first, then matching local HD studio photo, then category icon fallback.
export default function ProductImage({ product, className = '', style, lazy = true }) {
  const uploaded = imageSrc(product.image);
  const key = product.slug || toSlug(product.name);
  const src = uploaded || PRODUCT_PHOTOS[key] || CATEGORY_PHOTOS[product.category];

  if (src) {
    return (
      <img
        src={src}
        alt={product.name}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
        style={style}
        draggable={false}
      />
    );
  }

  const { Icon, bg } = FALLBACK[product.category] || FALLBACK.roasted;
  return (
    <div
      role="img"
      aria-label={product.name}
      style={style}
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br ${bg} ${className}`}
    >
      <Icon className="h-16 w-16 text-forest/70" strokeWidth={1.4} />
      <span className="px-6 text-center font-display text-sm font-semibold text-forest/70">{product.name}</span>
    </div>
  );
}
