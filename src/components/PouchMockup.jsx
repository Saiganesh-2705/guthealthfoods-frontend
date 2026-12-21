import { imageSrc } from '../lib/api';

// Built-in HD food photography visible through each pouch's clear viewing window.
const WINDOW_PHOTOS = {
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

const CATEGORY_TAG = {
  roasted: 'OIL-FREE ROAST',
  laddu: 'NO ADDED SUGAR',
  sprouted: 'SPROUTED CRISP',
};

const toSlug = (s = '') =>
  s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Renders the uploaded /admin photo directly if present; otherwise displays a responsive
// studio-style stand-up zipper pouch mockup branded for Gut Health Foods with a clear
// window showing the product's HD photo and a live pack-weight pill.
export default function PouchMockup({ product, weightLabel, className = '', style }) {
  const uploaded = imageSrc(product.image);
  if (uploaded) {
    return (
      <img
        src={uploaded}
        alt={product.name}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-contain ${className}`}
        style={style}
        draggable={false}
      />
    );
  }

  const key = product.slug || toSlug(product.name);
  const photo = WINDOW_PHOTOS[key] || CATEGORY_PHOTOS[product.category] || '/images/cat-roasted.jpg';
  const shortTag = CATEGORY_TAG[product.category] || 'OIL-FREE SNACK';
  const label = weightLabel || product.variants?.[0]?.label || '100g';

  // Compact display title for the pouch front label
  const shortName = product.name
    .replace('Sprouted Dry Green Gram Mixture', 'Sprouted Moong Mix')
    .replace('Peanut Ball and Seeds Laddu', 'Peanut & Seeds Laddu')
    .replace('Pepper Cashew & Pumpkin Seed', 'Pepper Cashew Mix')
    .replace('Spicy Nuts and Seeds Mix', 'Spicy Nuts & Seeds')
    .replace('Roasted Pepper Cashew', 'Pepper Cashew');

  return (
    <div
      style={style}
      className={`relative flex h-full w-full items-center justify-center bg-white ${className}`}
    >
      {/* Subtle bowl accent tucked to the bottom-left behind the pouch (echoing studio reference) */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[12%] left-[12%] h-[34%] w-[36%] overflow-hidden rounded-full border-2 border-[#D7C3A3] bg-white shadow-[0_12px_20px_-10px_rgba(60,36,15,0.45)]"
      >
        <img src={photo} alt="" loading="lazy" className="h-full w-full object-cover scale-110" />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#8C4A27] via-[#A95D34]/85 to-transparent" />
      </div>

      {/* Standing zipper pouch shadow on studio floor */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[7%] right-[14%] h-4 w-[56%] rounded-full bg-black/15 blur-md"
      />

      {/* Stand-up matte cream kraft pouch */}
      <div className="relative ml-[18%] flex h-[86%] w-[56%] max-w-[196px] flex-col overflow-hidden rounded-t-[10px] rounded-b-[18px] border border-[#DFD5C3] bg-gradient-to-br from-[#FAF6EE] via-[#F2EADA] to-[#E6DBC6] shadow-[0_18px_32px_-14px_rgba(20,54,15,0.38),inset_2px_0_8px_rgba(255,255,255,0.8),inset_-4px_0_10px_rgba(92,58,33,0.12)]">
        {/* Top heat-seal crimp & zipper groove */}
        <div className="relative h-[8%] w-full border-b border-[#D7CBB4] bg-gradient-to-b from-[#EDE3D0] to-[#F7F2E8]">
          <span
            aria-hidden
            className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
          />
          <span
            aria-hidden
            className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full bg-white"
          />
          <div className="absolute inset-x-2 bottom-[2px] h-[2px] rounded-full bg-[#D2C3A8]/80" />
        </div>

        {/* Center label: logo + product name + veg mark */}
        <div className="relative flex flex-col items-center px-2 pt-2 text-center">
          {/* Indian vegetarian symbol (top-left) */}
          <span
            aria-hidden
            className="absolute left-2 top-2 grid h-3 w-3 place-items-center border border-[#1E6B27] bg-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E6B27]" />
          </span>

          {/* Tiny golden seal (top-right) */}
          <span
            aria-hidden
            className="absolute right-1.5 top-1.5 grid h-6 w-6 place-items-center rounded-full border border-[#D4A00A] bg-[#F5C400] text-[6px] font-extrabold leading-none text-[#1A4314] shadow-sm"
          >
            0% OIL
          </span>

          <img
            src="/images/logo.jpg"
            alt=""
            className="h-8 w-8 rounded-full bg-white object-cover shadow-sm ring-1 ring-[#D4A00A]/70 sm:h-9 sm:w-9"
          />
          <p className="mt-1 font-display text-[8px] font-extrabold uppercase tracking-[0.14em] text-[#1A4314]">
            Gut Health Foods
          </p>
          <p className="mt-0.5 line-clamp-2 font-display text-[11px] font-extrabold leading-[1.1] text-[#14360F] sm:text-xs">
            {shortName}
          </p>
        </div>

        {/* Die-cut clear viewing window revealing the actual HD product photo */}
        <div className="relative mx-auto mt-1.5 h-[40%] w-[78%] overflow-hidden rounded-[44%] border-2 border-[#D4C3A3] bg-white shadow-[inset_0_3px_8px_rgba(0,0,0,0.22)]">
          <img
            src={photo}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover scale-110"
          />
          {/* Glossy clear-plastic highlight diagonal */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/25 to-white/10"
          />
        </div>

        {/* Lower forest-green pouch band + golden weight pill */}
        <div className="relative mt-auto flex flex-col items-center justify-center gap-1 bg-gradient-to-b from-[#1E5C22] to-[#14360F] px-2 py-2 text-center text-cream">
          <p className="font-display text-[7px] font-bold tracking-[0.14em] text-[#F5C400]">
            {shortTag}
          </p>
          <span className="rounded-full bg-[#F5C400] px-2.5 py-0.5 font-display text-[9px] font-extrabold uppercase leading-none text-[#14360F] shadow-sm">
            {label}
          </span>
        </div>

        {/* Subtle vertical foil crease highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-2 w-2 bg-gradient-to-r from-white/35 to-transparent"
        />
      </div>
    </div>
  );
}
