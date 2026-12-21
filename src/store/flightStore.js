import { create } from 'zustand';

// Tiny store that drives the "flying pack" animation when something is added to the cart.
export const useFlights = create((set) => ({
  flights: [],
  launch: (from) =>
    set((s) => ({ flights: [...s.flights, { id: crypto.randomUUID(), from }] })),
  land: (id) => set((s) => ({ flights: s.flights.filter((f) => f.id !== id) })),
}));

// Call with the clicked button's element; no-ops gracefully if the cart icon is missing.
export function flyToCart(el) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  useFlights.getState().launch({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
}
