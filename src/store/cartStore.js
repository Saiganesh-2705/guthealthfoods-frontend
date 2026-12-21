import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Cart lines are keyed by product + variant. Each line keeps a snapshot of the
// product's variants so the drawer can switch weights without another API call.
// (Prices shown here are for display; the server recomputes the real total.)
const keyOf = (productId, variantId) => `${productId}:${variantId}`;

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),

      add: (product, variant, quantity = 1) =>
        set((state) => {
          const key = keyOf(product._id, variant._id);
          const existing = state.items.find((i) => i.key === key);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.key === key ? { ...i, quantity: Math.min(50, i.quantity + quantity) } : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                key,
                productId: product._id,
                variantId: variant._id,
                name: product.name,
                image: product.image,
                category: product.category,
                variantLabel: variant.label,
                price: variant.price,
                quantity,
                variants: product.variants.map((v) => ({ _id: v._id, label: v.label, price: v.price })),
              },
            ],
          };
        }),

      setQuantity: (key, quantity) =>
        set((state) => ({
          items:
            quantity < 1
              ? state.items.filter((i) => i.key !== key)
              : state.items.map((i) => (i.key === key ? { ...i, quantity: Math.min(50, quantity) } : i)),
        })),

      remove: (key) => set((state) => ({ items: state.items.filter((i) => i.key !== key) })),

      // Swap a line to another weight; merge if that weight is already in the cart.
      switchVariant: (key, variantId) =>
        set((state) => {
          const line = state.items.find((i) => i.key === key);
          const variant = line?.variants.find((v) => v._id === variantId);
          if (!line || !variant) return state;

          const newKey = keyOf(line.productId, variantId);
          const updated = { ...line, key: newKey, variantId, variantLabel: variant.label, price: variant.price };
          const dupe = state.items.find((i) => i.key === newKey && i.key !== key);

          if (dupe) {
            return {
              items: state.items
                .filter((i) => i.key !== key)
                .map((i) => (i.key === newKey ? { ...i, quantity: Math.min(50, i.quantity + line.quantity) } : i)),
            };
          }
          return { items: state.items.map((i) => (i.key === key ? updated : i)) };
        }),

      clear: () => set({ items: [] }),

      count: () => get().items.reduce((n, i) => n + i.quantity, 0),
      total: () => get().items.reduce((n, i) => n + i.price * i.quantity, 0),
    }),
    {
      name: 'ghf-cart', // localStorage key
      partialize: (state) => ({ items: state.items }),
    }
  )
);
