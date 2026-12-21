import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Flame, Sparkles, X } from 'lucide-react';
import { FadeUp } from './Motion';

const COMPARE = {
  ours: {
    label: 'Our Dry-Roast Way',
    badge: 'Gut Health Foods',
    headline: 'Light, crisp & honest in every handful',
    metrics: [
      { label: 'Added Frying Oil', value: 0, display: '0% Oil' },
      { label: 'Refined Sugar (Laddus)', value: 0, display: '0g Sugar' },
      { label: 'Whole Ingredients', value: 100, display: '100% Real' },
      { label: 'Batch Freshness', value: 96, display: 'Small Batch' },
    ],
    points: [
      'Slow dry-roasted in heavy pans — never deep fried',
      'Laddus naturally sweetened only by soft dates & raisins',
      'Green gram sprouted gently before roasting for lightness',
      'Packed in clean airtight pouches & jars',
    ],
    barColor: 'bg-gradient-to-r from-forest to-gold',
    icon: Check,
  },
  typical: {
    label: 'Typical Fried Snacks',
    badge: 'Store-Shelf Mixtures',
    headline: 'Heavy oil coating & hidden fillers',
    metrics: [
      { label: 'Added Frying Oil', value: 78, display: 'High Oil' },
      { label: 'Refined Sugar / Syrup', value: 65, display: 'Added Sugar' },
      { label: 'Whole Ingredients', value: 42, display: 'Mixed Fillers' },
      { label: 'Batch Freshness', value: 35, display: 'Long Shelf' },
    ],
    points: [
      'Often deep-fried in reused palm or refined oil',
      'Sweet snacks rely on refined sugar or jaggery syrup',
      'Artificial flavouring dust or glossy coatings',
      'Leaves a heavy, sluggish after-snack feel',
    ],
    barColor: 'bg-gradient-to-r from-[#C45328] to-roast-light',
    icon: X,
  },
};

export default function OilFreeCompare() {
  const [mode, setMode] = useState('ours');
  const active = COMPARE[mode];
  const Icon = active.icon;

  return (
    <section className="relative overflow-hidden bg-cream py-16 sm:py-24">
      <div className="container-x">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#C45328]">
            <Sparkles className="h-3.5 w-3.5" />
            Taste the Difference
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Why dry-roasted feels so different
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-roast/80 sm:text-base">
            Switch between the two tabs to compare how we make everyday crunch versus typical packaged mixtures.
          </p>

          {/* shadcn-style animated sliding switcher */}
          <div
            className="mx-auto mt-7 inline-flex rounded-full border border-forest/15 bg-white p-1.5 shadow-soft"
            role="tablist"
            aria-label="Snack comparison"
          >
            {[
              { id: 'ours', label: 'Our Dry-Roast Way' },
              { id: 'typical', label: 'Typical Fried Snacks' },
            ].map((t) => {
              const isSelected = mode === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setMode(t.id)}
                  className={`relative rounded-full px-4 py-2 font-display text-xs font-bold transition-colors sm:px-6 sm:text-sm ${
                    isSelected ? 'text-cream' : 'text-forest-dark hover:text-forest'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="compare-mode-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-full shadow-sm ${
                        t.id === 'ours' ? 'bg-forest' : 'bg-[#C45328]'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{t.label}</span>
                </button>
              );
            })}
          </div>
        </FadeUp>

        <div className="mx-auto mt-10 grid max-w-5xl items-center gap-8 rounded-[2.25rem] border border-forest/10 bg-white p-6 shadow-lift sm:p-10 lg:grid-cols-12">
          {/* Left: animated photo preview */}
          <div className="relative lg:col-span-5">
            <div className="overflow-hidden rounded-[1.75rem] bg-[#E4EFE0]">
              <motion.img
                key={mode}
                src={mode === 'ours' ? '/images/gallery-roasting.jpg' : '/images/cat-roasted.jpg'}
                alt={active.label}
                initial={{ opacity: 0.4, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`aspect-[4/3] w-full object-cover ${
                  mode === 'typical' ? 'grayscale-[45%] contrast-[0.96]' : ''
                }`}
              />
            </div>
            <span
              className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-bold text-cream shadow ${
                mode === 'ours' ? 'bg-forest' : 'bg-[#C45328]'
              }`}
            >
              <Flame className="h-3.5 w-3.5" />
              {active.badge}
            </span>
          </div>

          {/* Right: animated bars & honest checklist */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-forest-dark sm:text-[26px]">
              {active.headline}
            </h3>

            <div className="mt-5 space-y-4">
              {active.metrics.map((m) => (
                <div key={m.label}>
                  <div className="mb-1.5 flex items-center justify-between text-xs font-semibold sm:text-sm">
                    <span className="text-forest-dark">{m.label}</span>
                    <span className={mode === 'ours' ? 'text-forest font-bold' : 'text-[#C45328] font-bold'}>
                      {m.display}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-cream-warm">
                    <motion.div
                      initial={false}
                      animate={{ width: `${Math.max(m.value, 6)}%` }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className={`h-full rounded-full ${active.barColor}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-6 grid gap-2.5 text-sm text-roast/85 sm:grid-cols-2">
              {active.points.map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-cream ${
                      mode === 'ours' ? 'bg-forest' : 'bg-[#C45328]'
                    }`}
                  >
                    <Icon className="h-3 w-3" />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
