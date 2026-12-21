import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { useProducts } from '../hooks/useProducts';
import { CATEGORIES } from '../lib/config';

// Category pills + product grid + detail modal. Used on Home (featured) and Shop (everything).
export default function ProductBrowser({ initialCategory = 'all', featuredOnly = false, limit }) {
  const { products, loading, error, reload } = useProducts();
  const [category, setCategory] = useState(initialCategory);
  const [selected, setSelected] = useState(null);

  const visible = useMemo(() => {
    const safe = Array.isArray(products) ? products : [];
    let list = category === 'all' ? safe : safe.filter((p) => p.category === category);
    if (featuredOnly && category === 'all') {
      const f = list.filter((p) => p.featured);
      list = f.length ? f : list;
    }
    return limit ? list.slice(0, limit) : list;
  }, [products, category, featuredOnly, limit]);

  return (
    <div>
      <div
        className="mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-full border border-forest/15 bg-white p-1.5 shadow-soft"
        role="tablist"
        aria-label="Product categories"
      >
        {CATEGORIES.map((c) => {
          const isActive = category === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => setCategory(c.id)}
              className={`relative rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors sm:px-5 ${
                isActive ? 'text-cream' : 'text-forest hover:text-forest-dark'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="shop-category-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-forest shadow-sm"
                />
              )}
              <span className="relative z-10">{c.label}</span>
            </button>
          );
        })}
      </div>

      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-busy>
          {Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-[460px] animate-pulse rounded-2xl bg-forest/5" />)}
        </div>
      )}

      {error && !loading && (
        <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-center shadow-soft">
          <p className="font-semibold">We could not load the products.</p>
          <p className="mt-1 text-sm text-roast/70">{error}</p>
          <button onClick={reload} className="btn-green mt-4">Try again</button>
        </div>
      )}

      {!loading && !error && (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p._id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, delay: (i % 4) * 0.05 }}
              >
                <ProductCard product={p} onOpen={setSelected} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {!loading && !error && visible.length === 0 && <p className="text-center text-roast/70">Nothing here yet. Check back soon!</p>}

      <AnimatePresence>
        {selected && <ProductModal key={selected._id} product={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
