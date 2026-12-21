import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, PackageCheck, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { whatsappHelloUrl } from '../lib/whatsapp';
import { FadeUp } from './Motion';

const HUBS = [
  { city: 'Chennai', eta: '1–2 days', note: 'Same-week dispatch straight from our roasting kitchen.' },
  { city: 'Coimbatore', eta: '2–3 days', note: 'Airtight kraft pouches packed fresh to stay crisp.' },
  { city: 'Madurai', eta: '2–3 days', note: 'Popular for family snack packs & festive laddus.' },
  { city: 'Trichy', eta: '2–3 days', note: 'Quick courier delivery for homes & office pantries.' },
  { city: 'Bengaluru', eta: '2–4 days', note: 'Delivered across tech parks, apartments & studios.' },
  { city: 'Pan-India', eta: '3–6 days', note: 'Tracked shipping for individual & corporate orders.' },
];

export default function ReachBanner() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState(0);
  const current = HUBS[selected];

  return (
    <section className="relative overflow-hidden bg-cream py-14 sm:py-20">
      {/* Faint botanical ring watermark */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full border border-dashed border-forest/10"
      />

      <div className="container-x relative">
        <FadeUp>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: stacked editorial headline */}
            <div className="text-center lg:col-span-4 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-forest/15 bg-[#E4EFE0] px-3.5 py-1 text-xs font-semibold text-forest-dark">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C45328] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C45328]" />
                </span>
                Dispatching Fresh Daily
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-forest-dark sm:text-4xl lg:text-[42px]">
                Goodness,
                <span className="block text-[#C45328]">Delivered Fresh</span>
                to Your Door
              </h2>

              <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-roast/80 lg:mx-0">
                No stale supermarket shelves. Every pack is roasted, cooled, and sealed before shipping straight to your city.
              </p>
            </div>

            {/* Right: Soft rounded sage pill showcase (original evolution of reference banner) */}
            <div className="relative lg:col-span-8">
              <div className="relative overflow-hidden rounded-[2.5rem] bg-[#E4EFE0] px-6 py-8 shadow-soft sm:rounded-[3rem] sm:px-10 sm:py-10">
                {/* Floating emblem badge peeking gently inside corner */}
                <motion.div
                  animate={reduce ? undefined : { y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                  className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-forest/10 pb-5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/logo.jpg"
                      alt="Gut Health Foods"
                      className="h-12 w-12 rounded-full bg-white object-cover shadow-sm ring-2 ring-gold/60"
                    />
                    <div>
                      <p className="font-display text-base font-extrabold text-forest-dark sm:text-lg">
                        Shipping across Tamil Nadu &amp; Pan-India
                      </p>
                      <p className="text-xs font-medium text-roast/75">
                        Tap a city below to check typical delivery times
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1.5 text-xs font-bold text-forest-dark shadow-sm">
                    <PackageCheck className="h-3.5 w-3.5 text-forest" />
                    Airtight Sealed
                  </span>
                </motion.div>

                {/* Interactive city selector chips with sliding active pill */}
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Delivery hubs">
                  {HUBS.map((hub, i) => {
                    const active = i === selected;
                    return (
                      <button
                        key={hub.city}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelected(i)}
                        className={`relative rounded-full px-4 py-2 font-display text-xs font-bold transition-colors sm:text-sm ${
                          active ? 'text-cream' : 'bg-white/75 text-forest-dark hover:bg-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="delivery-city-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[#C45328] shadow-sm"
                          />
                        )}
                        <span className="relative z-10 inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {hub.city}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live animated ETA card */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.city}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="mt-5 flex flex-col justify-between gap-4 rounded-2xl bg-white/90 p-5 shadow-sm sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-forest text-gold">
                        <Truck className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-extrabold text-forest-dark">
                          {current.city} · <span className="text-[#C45328]">{current.eta}</span>
                        </p>
                        <p className="text-xs leading-relaxed text-roast/80 sm:text-sm">
                          {current.note}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap gap-2">
                      <a
                        href={whatsappHelloUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-green !px-5 !py-2.5 text-xs sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Order Now
                      </a>
                      <Link
                        to="/contact?topic=bulk"
                        className="inline-flex items-center gap-1 rounded-full border border-forest/20 bg-cream px-4 py-2.5 font-display text-xs font-bold text-forest-dark transition hover:border-forest sm:text-sm"
                      >
                        Bulk Quote <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
