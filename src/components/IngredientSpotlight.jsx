import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FadeUp } from './Motion';

// General nutrition notes about each ingredient; keep claims modest and non-medical.
const INGREDIENTS = [
  { name: 'Flax Seed', emoji: '🌱', benefit: 'A natural source of fibre and plant omega-3 (ALA), both friendly to digestion.' },
  { name: 'Green Gram', emoji: '🫘', benefit: 'Light, protein-rich and fibre-rich. Sprouting makes it even easier to digest.' },
  { name: 'Dates', emoji: '🌴', benefit: 'Natural sweetness plus fibre, so our laddus need no added sugar.' },
  { name: 'Almond', emoji: '🌰', benefit: 'Vitamin E, magnesium and healthy fats with a satisfying crunch.' },
  { name: 'Pumpkin Seeds', emoji: '🎃', benefit: 'A good source of zinc, magnesium and plant protein.' },
  { name: 'Raisins', emoji: '🍇', benefit: 'Natural sweetness, fibre and antioxidants in every bite.' },
];

export default function IngredientSpotlight() {
  const [active, setActive] = useState(0);
  const current = INGREDIENTS[active];

  return (
    <section id="ingredients" className="bg-forest-dark py-20 text-cream">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <FadeUp>
          <p className="font-display text-sm font-bold uppercase tracking-widest text-gold">Ingredient Spotlight</p>
          <h2 className="mt-2 text-3xl font-extrabold !text-cream sm:text-4xl">Good for your gut, straight from nature.</h2>
          <p className="mt-4 max-w-md text-cream/75">
            Fibre, healthy fats and plant protein, with nothing deep fried. Tap an ingredient to see what it brings to the bowl.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" role="tablist">
            {INGREDIENTS.map((ing, i) => (
              <button
                key={ing.name}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  i === active ? 'bg-gold text-forest-dark' : 'bg-cream/10 text-cream hover:bg-cream/20'
                }`}
              >
                {ing.name}
              </button>
            ))}
          </div>
        </FadeUp>

        <div className="relative min-h-72 overflow-hidden rounded-3xl bg-gradient-to-br from-forest-light to-forest p-8 shadow-lift">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              role="tabpanel"
              initial={{ opacity: 0, y: 20, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex h-full flex-col items-start gap-4"
            >
              <motion.span
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="text-7xl"
                aria-hidden
              >
                {current.emoji}
              </motion.span>
              <h3 className="text-3xl font-extrabold !text-gold">{current.name}</h3>
              <p className="text-lg leading-relaxed text-cream/90">{current.benefit}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
