import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Info, Plus } from 'lucide-react';
import ProductImage from './ProductImage';
import { formatPrice } from '../lib/config';
import { useCart } from '../store/cartStore';
import { flyToCart } from '../store/flightStore';

export default function ProductCard({ product, onOpen }) {
  const [variantId, setVariantId] = useState(product.variants[0]._id);
  const [showIngredients, setShowIngredients] = useState(false);
  const add = useCart((s) => s.add);
  const btnRef = useRef(null);
  const variant = product.variants.find((v) => v._id === variantId) || product.variants[0];
  const soldOut = variant.stock < 1;

  // 3D tilt: pointer position -> spring-smoothed rotation. Mouse only, so touch scrolling stays natural.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 20 });
  const rotX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    setShowIngredients(false);
  };

  const handleAdd = () => {
    add(product, variant, 1);
    flyToCart(btnRef.current);
  };

  return (
    <div style={{ perspective: 900 }} className="h-full">
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onMouseEnter={() => setShowIngredients(true)}
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow hover:shadow-lift"
      >
        <button onClick={() => onOpen(product)} className="relative block aspect-[4/3] overflow-hidden text-left" aria-label={`View ${product.name}`}>
          <ProductImage product={product} className="transition duration-500 group-hover:scale-105" />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {product.badges.slice(0, 2).map((b) => (
              <span key={b} className="rounded-full bg-forest px-2.5 py-1 text-[11px] font-semibold text-cream shadow">
                {b}
              </span>
            ))}
          </div>

          {/* Ingredient drawer: slides up on hover (desktop) or via the info button (touch) */}
          <AnimatePresence>
            {showIngredients && (
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                style={{ backgroundColor: 'rgba(20, 54, 15, 0.94)' }}
                className="absolute inset-x-0 bottom-0 p-3.5 text-cream backdrop-blur"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wide text-gold">Ingredients</p>
                <p className="text-sm leading-snug">{product.ingredients.join(' · ')}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </button>

        <button
          onClick={() => setShowIngredients((s) => !s)}
          aria-label="Toggle ingredients"
          aria-pressed={showIngredients}
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-forest shadow md:hidden"
        >
          <Info className="h-4 w-4" />
        </button>

        <div className="flex flex-1 flex-col p-5" style={{ transform: 'translateZ(30px)' }}>
          <h3 className="text-lg font-bold leading-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-roast/80">{product.tagline}</p>

          <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Pack size">
            {product.variants.map((v) => (
              <button
                key={v._id}
                role="radio"
                aria-checked={v._id === variantId}
                onClick={() => setVariantId(v._id)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  v._id === variantId
                    ? 'border-forest bg-forest text-cream'
                    : 'border-roast/20 text-roast hover:border-forest'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-between pt-5">
            <motion.span key={variant._id} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-2xl font-extrabold text-forest-dark">
              {formatPrice(variant.price)}
            </motion.span>
            <motion.button
              ref={btnRef}
              whileTap={{ scale: 0.88 }}
              onClick={handleAdd}
              disabled={soldOut}
              className="btn-gold !px-4 !py-2.5 text-sm"
            >
              {soldOut ? 'Sold out' : (<><Plus className="h-4 w-4" /> Add</>)}
            </motion.button>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
