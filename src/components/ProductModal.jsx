import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, MessageCircle, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import PouchMockup from './PouchMockup';
import { formatPrice } from '../lib/config';
import { buildWhatsAppOrderUrl } from '../lib/whatsapp';
import { useCart } from '../store/cartStore';
import { flyToCart } from '../store/flightStore';

export default function ProductModal({ product, onClose }) {
  const [variantId, setVariantId] = useState(product.variants[0]._id);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(null); // {x, y} in % while hovering the image
  const add = useCart((s) => s.add);
  const open = useCart((s) => s.open);
  const btnRef = useRef(null);
  const variant = product.variants.find((v) => v._id === variantId);

  // Esc to close + lock page scroll while open.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  const handleAdd = () => {
    add(product, variant, qty);
    flyToCart(btnRef.current);
    onClose();
    setTimeout(open, 450); // let the flying pack land first
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-end bg-black/60 p-0 backdrop-blur-sm sm:place-items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        className="relative grid max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-3xl bg-cream sm:rounded-3xl md:grid-cols-2"
      >
        <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white shadow">
          <X className="h-4 w-4" />
        </button>

        {/* Image with hover zoom */}
        <div
          className="relative aspect-square cursor-zoom-in overflow-hidden bg-white md:aspect-auto md:min-h-[460px]"
          onMouseMove={onMove}
          onMouseLeave={() => setZoom(null)}
        >
          <PouchMockup
            product={product}
            weightLabel={variant.label}
            className="transition-transform duration-200"
            style={zoom ? { transform: 'scale(1.8)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          />
        </div>

        <div className="flex flex-col gap-5 p-6 md:p-8">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              {product.badges.map((b) => (
                <span key={b} className="chip"><Check className="mr-1 h-3 w-3" />{b}</span>
              ))}
            </div>
            <h2 className="text-2xl font-extrabold md:text-3xl">{product.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-roast/90">{product.description}</p>
          </div>

          <div>
            <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-roast-light">Ingredients</h4>
            <p className="text-sm">{product.ingredients.join(', ')}</p>
          </div>

          {product.highlights?.length > 0 && (
            <ul className="space-y-1.5 rounded-2xl bg-forest-50 p-4 text-sm text-forest-dark">
              {product.highlights.map((h) => (
                <li key={h} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />{h}</li>
              ))}
            </ul>
          )}

          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-roast-light">Pack size</h4>
            <div className="flex flex-wrap gap-2" role="radiogroup">
              {product.variants.map((v) => (
                <button
                  key={v._id}
                  role="radio"
                  aria-checked={v._id === variantId}
                  onClick={() => setVariantId(v._id)}
                  className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${
                    v._id === variantId ? 'border-forest bg-forest text-cream' : 'border-roast/20 hover:border-forest'
                  }`}
                >
                  {v.label} · {formatPrice(v.price)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-2.5 pt-2">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border-2 border-roast/20 bg-white">
                <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-items-center"><Minus className="h-4 w-4" /></button>
                <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
                <button aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(50, q + 1))} className="grid h-10 w-10 place-items-center"><Plus className="h-4 w-4" /></button>
              </div>
              <button ref={btnRef} onClick={handleAdd} disabled={variant.stock < 1} className="btn-gold flex-1">
                <ShoppingBag className="h-5 w-5" />
                {variant.stock < 1 ? 'Sold out' : `Add to Cart · ${formatPrice(variant.price * qty)}`}
              </button>
            </div>
            {variant.stock > 0 && (
              <a
                href={buildWhatsAppOrderUrl([
                  { name: product.name, variantLabel: variant.label, price: variant.price, quantity: qty },
                ])}
                target="_blank"
                rel="noopener noreferrer"
                className="btn w-full bg-[#25D366] !py-2.5 text-sm text-white hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Order {qty} pouch{qty > 1 ? 'es' : ''} on WhatsApp
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
