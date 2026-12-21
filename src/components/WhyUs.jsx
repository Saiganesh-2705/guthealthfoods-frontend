import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Heart, ShieldCheck } from 'lucide-react';
import { FadeUp } from './Motion';
import TiltCard3D from './ui/TiltCard3D';

const GALLERY = [
  {
    src: '/images/gallery-roasting.jpg',
    title: 'Slow dry-roasted in cast iron',
    text: 'Zero oil, low heat, stirred by hand until golden and crisp.',
  },
  {
    src: '/images/gallery-laddus.jpg',
    title: 'Hand-rolled date & nut laddus',
    text: 'Sweetened purely by soft dates and raisins — no refined sugar.',
  },
  {
    src: '/images/gallery-packing.jpg',
    title: 'Packed fresh in small batches',
    text: 'Sealed in clean kraft pouches & jars so every crunch arrives lively.',
  },
  {
    src: '/images/cat-sprouted.jpg',
    title: 'Sprouted for lighter digestion',
    text: 'Green gram is soaked, sprouted, dried gently, and roasted crisp.',
  },
  {
    src: '/images/cat-giftbox.jpg',
    title: 'Wrapped with warmth & care',
    text: 'Eco-kraft gift hampers tied with twine for teams and families.',
  },
  {
    src: '/images/cat-roasted.jpg',
    title: 'Whole, honest ingredients',
    text: 'No palm oil, no mystery coatings — nothing you cannot pronounce.',
  },
];

const PILLARS = [
  { Icon: Flame, label: 'Zero oil roasting' },
  { Icon: Heart, label: 'No added sugar' },
  { Icon: ShieldCheck, label: 'Small-batch fresh' },
];

export default function WhyUs() {
  const track = useRef(null);
  const [page, setPage] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 12);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 12);
    const slides = el.querySelectorAll('[data-why-slide]');
    if (!slides.length) return;
    const center = el.scrollLeft + el.clientWidth * 0.35;
    let closest = 0;
    let best = Infinity;
    slides.forEach((s, idx) => {
      const dist = Math.abs(s.offsetLeft + s.offsetWidth * 0.5 - center);
      if (dist < best) {
        best = dist;
        closest = idx;
      }
    });
    setPage(closest);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    sync();
    el.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      el.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [sync]);

  const scrollTo = (idx) => {
    const el = track.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(GALLERY.length - 1, idx));
    const slide = el.querySelectorAll('[data-why-slide]')[clamped];
    if (slide) el.scrollTo({ left: slide.offsetLeft - 16, behavior: 'smooth' });
  };

  return (
    <section className="leaf-pattern relative overflow-hidden bg-cream-warm py-16 sm:py-24">
      <div className="container-x">
        <FadeUp className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-terra sm:text-4xl">
              Why Gut Health Foods?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-roast/85 sm:text-base">
              We started with one simple question: why does a crunchy snack have to be deep fried or full of sugar? So we roast whole nuts, seeds, and sprouted pulses without a single drop of frying oil — honest food made for everyday living.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PILLARS.map(({ Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/10 bg-sage px-3.5 py-1.5 text-xs font-semibold text-forest-dark"
              >
                <Icon className="h-3.5 w-3.5 text-forest" />
                {label}
              </span>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Edge-peek horizontal photo gallery with 3D tilt cards */}
      <div className="relative mt-9 sm:mt-11">
        <button
          type="button"
          onClick={() => scrollTo(page - 1)}
          disabled={!canPrev}
          aria-label="Previous photo"
          className="absolute left-3 top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-forest-dark/80 text-cream shadow-lift backdrop-blur transition hover:bg-forest-dark disabled:pointer-events-none disabled:opacity-0 sm:grid lg:left-6"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={() => scrollTo(page + 1)}
          disabled={!canNext}
          aria-label="Next photo"
          className="absolute right-3 top-[38%] z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-forest-dark/80 text-cream shadow-lift backdrop-blur transition hover:bg-forest-dark disabled:pointer-events-none disabled:opacity-0 sm:grid lg:right-6"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={track}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollTo(page + 1);
            if (e.key === 'ArrowLeft') scrollTo(page - 1);
          }}
          aria-label="Inside our kitchen photo gallery"
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-4 sm:gap-5 sm:px-8 lg:px-14"
        >
          {GALLERY.map(({ src, title, text }, i) => (
            <figure
              key={title}
              data-why-slide={i}
              className="w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31vw] xl:w-[29vw]"
            >
              <TiltCard3D maxTilt={6} className="rounded-[1.5rem]">
                <div className="group overflow-hidden rounded-[1.5rem] bg-sage/60 shadow-soft ring-1 ring-forest/5 transition-shadow duration-300 hover:shadow-lift">
                  <img
                    src={src}
                    alt={title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </TiltCard3D>
              <figcaption className="mt-3 px-1">
                <p className="font-display text-sm font-bold text-forest-dark sm:text-[15px]">
                  {title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-roast/75 sm:text-[13px]">
                  {text}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Clickable synced pagination dots */}
        <div className="mt-4 flex justify-center gap-2" role="tablist" aria-label="Gallery slides">
          {GALLERY.map((c, i) => (
            <button
              key={c.title}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={`Slide ${i + 1}: ${c.title}`}
              onClick={() => scrollTo(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === page ? 'w-7 bg-terra' : 'w-2.5 bg-forest/20 hover:bg-forest/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
