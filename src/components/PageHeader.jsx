import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const DEFAULT_SLIDES = [
  { src: '/images/gallery-roasting.jpg', label: 'Slow Dry-Roasted · Zero Oil' },
  { src: '/images/cat-roasted.jpg', label: 'Whole Nuts & Seed Crunch' },
  { src: '/images/gallery-laddus.jpg', label: 'Hand-Rolled Date Laddus' },
  { src: '/images/cat-giftbox.jpg', label: 'Eco-Kraft Gift Hampers' },
];

// Alternating camera-move presets so photo cross-fades feel like a handheld brand film.
const CAMERA_MOVES = [
  { from: { scale: 1.16, x: '-1.5%', y: '1%' }, to: { scale: 1.09, x: '1.5%', y: '-1%' } },
  { from: { scale: 1.09, x: '1.5%', y: '-1%' }, to: { scale: 1.17, x: '-1.5%', y: '1%' } },
  { from: { scale: 1.14, x: '0%', y: '1.5%' }, to: { scale: 1.09, x: '0%', y: '-1.5%' } },
  { from: { scale: 1.16, x: '1.2%', y: '0%' }, to: { scale: 1.09, x: '-1.2%', y: '0%' } },
];

// Full-viewport cinematic banner shared across inner pages (/shop, /about, /contact),
// matching the Home hero's size, centered typography, and fast video-like reel motion.
export default function PageHeader({ eyebrow, title, children, images = DEFAULT_SLIDES, videoSrc }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [idx, setIdx] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const normalized = images.map((item) =>
    typeof item === 'string' ? { src: item, label: '' } : item
  );

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  useEffect(() => {
    if (videoReady || reduce || normalized.length < 2) return;
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % normalized.length);
    }, 3000);
    return () => clearInterval(id);
  }, [videoReady, normalized.length, reduce]);

  const move = CAMERA_MOVES[idx % CAMERA_MOVES.length];

  return (
    <section
      ref={ref}
      className="relative flex h-[100svh] min-h-[560px] max-h-[860px] w-full items-center overflow-hidden bg-forest-dark pt-[72px] text-center text-cream"
    >
      {/* Full-bleed video or alternating Ken Burns HD photo reel */}
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-x-4 -bottom-20 -top-6"
      >
        {videoSrc && (
          <video
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={() => setVideoReady(true)}
            onError={() => setVideoReady(false)}
            className={`h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {!videoReady && (
          <AnimatePresence mode="sync">
            <motion.img
              key={normalized[idx].src}
              src={normalized[idx].src}
              alt=""
              initial={reduce ? { opacity: 1 } : { opacity: 0, ...move.from }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, ...move.to }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.65, ease: 'easeInOut' },
                scale: { duration: 3.4, ease: 'easeOut' },
                x: { duration: 3.4, ease: 'easeOut' },
                y: { duration: 3.4, ease: 'easeOut' },
              }}
              className="absolute inset-0 h-full w-full object-cover brightness-[1.06] saturate-[1.08] will-change-transform"
            />
          </AnimatePresence>
        )}

        {/* Light, bright airy veil + soft center halo so photos stay vivid & text stays crisp */}
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,24,10,0.42)_0%,rgba(12,24,10,0.14)_56%,rgba(12,24,10,0)_100%)]" />
      </motion.div>

      <div className="container-x relative z-10 flex flex-col items-center py-16 sm:py-24 lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center rounded-full border border-white/35 bg-black/30 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-gold backdrop-blur-md"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-tight !text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-[64px]"
          >
            {title}
          </motion.h1>
          {children && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.65)] sm:text-lg"
            >
              {children}
            </motion.p>
          )}

          {/* Progress dots + caption */}
          {!videoReady && normalized.length > 1 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs text-cream/85">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Banner scenes">
                {normalized.map((item, i) => (
                  <button
                    key={item.src}
                    type="button"
                    role="tab"
                    aria-selected={i === idx}
                    aria-label={item.label || `Scene ${i + 1}`}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === idx ? 'w-9 bg-gold' : 'w-2.5 bg-cream/35 hover:bg-cream/65'
                    }`}
                  />
                ))}
              </div>

              {normalized[idx].label && (
                <span className="hidden font-semibold tracking-wide text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.65)] sm:inline">
                  {normalized[idx].label}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
