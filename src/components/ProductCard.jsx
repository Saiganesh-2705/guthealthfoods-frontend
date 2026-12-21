import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ShoppingCart } from 'lucide-react';
import PouchMockup from './PouchMockup';
import { formatPrice } from '../lib/config';
import { useCart } from '../store/cartStore';
import { flyToCart } from '../store/flightStore';

const CATEGORY_LABELS = {
  roasted: 'ROASTED NUTS & SEEDS',
  laddu: 'NO-SUGAR LADDUS',
  sprouted: 'SPROUTED MIXES',
};

// Clean retail pouch-card layout inspired by saraswathicashews.com:
// white surface, POPULAR badge, crisp pack selector, bold INR price, Add to Cart + Quick View.
export default function ProductCard({ product, onOpen }) {
  const [variantId, setVariantId] = useState(product.variants[0]._id);
  const add = useCart((s) => s.add);
  const btnRef = useRef(null);
  const variant = product.variants.find((v) => v._id === variantId) || product.variants[0];
  const soldOut = variant.stock < 1;
  const catLabel = CATEGORY_LABELS[product.category] || 'GUT HEALTH FOODS';

  const handleAdd = () => {
    add(product, variant, 1);
    flyToCart(btnRef.current);
  };

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_6px_24px_-14px_rgba(20,54,15,0.22)] transition-shadow duration-300 hover:shadow-[0_16px_38px_-14px_rgba(20,54,15,0.3)]"
    >
      {/* Clean square white pouch stage (live standing packet mockup until real photo uploaded in /admin) */}
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name}`}
        className="relative block aspect-square w-full overflow-hidden bg-white p-2 text-left"
      >
        <div className="h-full w-full overflow-hidden rounded-xl bg-white transition-transform duration-500 ease-out group-hover:scale-[1.04]">
          <PouchMockup product={product} weightLabel={variant.label} />
        </div>

        {/* Top-left POPULAR / NEW / SALE pill matching reference */}
        {product.featured ? (
          <span className="absolute left-5 top-5 rounded-full bg-gold-deep px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            Popular
          </span>
        ) : product.badges?.[0]?.toLowerCase() === 'new' ? (
          <span className="absolute left-5 top-5 rounded-full bg-[#16A34A] px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            New
          </span>
        ) : product.badges?.[0]?.toLowerCase() === 'sale' ? (
          <span className="absolute left-5 top-5 rounded-full bg-[#E53935] px-2.5 py-1 font-display text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
            Sale
          </span>
        ) : (
          product.badges?.[0] && (
            <span className="absolute left-5 top-5 rounded-full bg-forest px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-wider text-cream shadow-sm">
              {product.badges[0]}
            </span>
          )
        )}
      </button>

      {/* Clean retail card body */}
      <div className="flex flex-1 flex-col px-4 pb-4 pt-1 sm:px-5 sm:pb-5">
        <p className="font-display text-[10px] font-bold uppercase tracking-[0.14em] text-[#4C7A42]">
          {catLabel}
        </p>

        <button
          type="button"
          onClick={() => onOpen(product)}
          className="mt-1 text-left font-display text-[15px] font-extrabold leading-snug text-forest-dark transition-colors hover:text-[#C45328] sm:text-base"
        >
          {product.name}
        </button>

        <p className="mt-0.5 text-xs font-medium text-roast/60">{variant.label}</p>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-roast/75">
          {product.description || product.tagline}
        </p>

        {/* Package selector + Price + Add to Cart locked to bottom edge for even alignment */}
        <div className="mt-auto pt-4">
          <p className="mb-1.5 text-[11px] font-bold text-forest-dark">Package</p>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={`Pack size for ${product.name}`}>
            {product.variants.map((v) => {
              const selected = v._id === variantId;
              return (
                <button
                  key={v._id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setVariantId(v._id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'border-forest bg-[#EEF4EC] text-forest-dark ring-1 ring-forest/20'
                      : 'border-roast/15 bg-[#F8F6F1] text-roast/80 hover:border-forest/40'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </div>

          <div className="mb-3 mt-4 flex items-baseline justify-between gap-2">
            <motion.span
              key={variant._id}
              initial={{ y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="font-display text-xl font-extrabold text-[#2E7D32]"
            >
              {formatPrice(variant.price)}
            </motion.span>
            <span
              className={`text-[11px] font-semibold ${
                soldOut ? 'text-red-600' : 'text-roast/60'
              }`}
            >
              {soldOut ? 'Out of stock' : 'Oil-free · Fresh'}
            </span>
          </div>

          {/* Full Add to Cart + Quick View eye button matching reference */}
          <div className="flex items-center gap-2">
            <motion.button
              ref={btnRef}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleAdd}
              disabled={soldOut}
              className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#2E7D32] px-3 font-display text-xs font-bold text-white shadow-sm transition hover:bg-[#1E5C22] disabled:pointer-events-none disabled:opacity-50 sm:text-[13px]"
            >
              <ShoppingCart className="h-4 w-4" />
              {soldOut ? 'Sold out' : 'Add to Cart'}
            </motion.button>

            <button
              type="button"
              onClick={() => onOpen(product)}
              aria-label={`Quick view ${product.name}`}
              title="Quick view details & ingredients"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-roast/20 bg-white text-forest-dark transition hover:border-forest hover:bg-[#EEF4EC]"
            >
              <Eye className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
