import { AnimatePresence, motion } from 'framer-motion';
import { Nut } from 'lucide-react';
import { useFlights } from '../store/flightStore';

// Mounted once at the app root. Each flight is a little gold pack that arcs from
// the Add button to the navbar cart icon.
export default function FlyLayer() {
  const flights = useFlights((s) => s.flights);
  const land = useFlights((s) => s.land);

  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden>
      <AnimatePresence>
        {flights.map((f) => {
          const target = document.getElementById('cart-icon')?.getBoundingClientRect();
          const tx = target ? target.left + target.width / 2 : window.innerWidth - 40;
          const ty = target ? target.top + target.height / 2 : 30;
          return (
            <motion.div
              key={f.id}
              className="absolute grid h-9 w-9 place-items-center rounded-xl bg-gold text-forest-dark shadow-lift"
              style={{ left: -18, top: -18 }}
              initial={{ x: f.from.x, y: f.from.y, scale: 1, rotate: 0, opacity: 1 }}
              animate={{
                x: [f.from.x, (f.from.x + tx) / 2, tx],
                y: [f.from.y, Math.min(f.from.y, ty) - 90, ty], // arcs upward, then drops in
                scale: [1, 1.15, 0.35],
                rotate: [0, 120, 300],
                opacity: [1, 1, 0.9],
              }}
              transition={{ duration: 0.75, ease: 'easeInOut', times: [0, 0.45, 1] }}
              onAnimationComplete={() => land(f.id)}
            >
              <Nut className="h-5 w-5" />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
