import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Leaf, MessageCircle } from 'lucide-react';
import { BRAND } from '../lib/config';
import { whatsappHelloUrl } from '../lib/whatsapp';

// Full-bleed showcase reel scenes (auto-cycles with Ken Burns cinematic motion).
// Drop your own `/hero-video.mp4` into `client/public/` and it plays automatically instead!
const REEL_SLIDES = [
  {
    src: '/images/gallery-roasting.jpg',
    label: 'Dry-Roasted in Cast Iron · Zero Oil',
  },
  {
    src: '/images/cat-roasted.jpg',
    label: 'Whole Nuts, Seeds & Pure Crunch',
  },
  {
    src: '/images/gallery-laddus.jpg',
    label: 'Hand-Rolled Date & Nut Laddus',
  },
  {
    src: '/images/cat-giftbox.jpg',
    label: 'Curated Eco-Kraft Gift Hampers',
  },
];

const CAMERA_MOVES = [
  { from: { scale: 1.16, x: '-1.5%', y: '1%' }, to: { scale: 1.09, x: '1.5%', y: '-1%' } },
  { from: { scale: 1.09, x: '1.5%', y: '-1%' }, to: { scale: 1.17, x: '-1.5%', y: '1%' } },
  { from: { scale: 1.14, x: '0%', y: '1.5%' }, to: { scale: 1.09, x: '0%', y: '-1.5%' } },
  { from: { scale: 1.16, x: '1.2%', y: '0%' }, to: { scale: 1.09, x: '-1.2%', y: '0%' } },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const sectionRef = useRef(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  // Subtle scroll-linked parallax on background media
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);

  // Auto-advance cinematic reel at a lively pace
  useEffect(() => {
    if (videoReady || reduce) return;
    const id = setInterval(() => {
      setSlideIdx((i) => (i + 1) % REEL_SLIDES.length);
    }, 3000);
    return () => clearInterval(id);
  }, [videoReady, reduce]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[560px] max-h-[860px] w-full items-center overflow-hidden bg-forest-dark pt-[72px] text-cream"
    >
      {/* Full-bleed background media: plays /hero-video.mp4 if available, else cinematic Ken Burns reel */}
      <motion.div
        style={reduce ? undefined : { y: bgY }}
        className="pointer-events-none absolute -inset-x-4 -bottom-20 -top-6"
      >
        <video
          src="/hero-video.mp4"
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

        {!videoReady && (
          <AnimatePresence mode="sync">
            <motion.img
              key={REEL_SLIDES[slideIdx].src}
              src={REEL_SLIDES[slideIdx].src}
              alt=""
              initial={reduce ? { opacity: 1 } : { opacity: 0, ...CAMERA_MOVES[slideIdx % CAMERA_MOVES.length].from }}
              animate={
                reduce
                  ? { opacity: 1 }
                  : { opacity: 1, ...CAMERA_MOVES[slideIdx % CAMERA_MOVES.length].to }
              }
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

      {/* Main centered editorial content */}
      <div className="container-x relative z-10 flex flex-col items-center py-16 text-center sm:py-24 lg:py-28">
        <div className="mx-auto flex max-w-3xl flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/30 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md"
          >
            <Leaf className="h-3.5 w-3.5 text-gold" />
            <span>100% Oil-Free · Dry Roasted · Small Batch</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight !text-cream [text-shadow:0_2px_18px_rgba(0,0,0,0.5)] sm:text-5xl lg:text-[66px]"
          >
            Gut Health Foods,
            <span className="mt-1 block text-gold [text-shadow:0_2px_16px_rgba(0,0,0,0.55)]">honest crunch daily.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-base font-medium leading-relaxed text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.65)] sm:text-lg"
          >
            Discover ready-to-eat nut, seed, and sprouted mixtures roasted dry without a single drop of oil or deep fry. From fibre-rich seed blends to date-sweetened laddus, every batch is crafted for cleaner digestion and real everyday taste.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-2 rounded-full bg-[#C45328] px-7 py-3.5 font-display text-sm font-bold text-cream shadow-lift transition hover:-translate-y-0.5 hover:bg-gold hover:text-forest-dark sm:text-[15px]"
            >
              Discover the Taste
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappHelloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/30 px-6 py-3.5 font-display text-sm font-semibold text-white backdrop-blur-md transition hover:bg-black/45"
            >
              <MessageCircle className="h-4 w-4 text-gold" />
              WhatsApp Us
            </a>
          </motion.div>

          {/* Compact centered reel controls + scene indicator */}
          {!videoReady && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-xs text-cream/85">
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Hero showcase scenes">
                {REEL_SLIDES.map((s, i) => (
                  <button
                    key={s.label}
                    type="button"
                    role="tab"
                    aria-selected={i === slideIdx}
                    aria-label={s.label}
                    onClick={() => setSlideIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      i === slideIdx ? 'w-9 bg-gold' : 'w-2.5 bg-cream/35 hover:bg-cream/60'
                    }`}
                  />
                ))}
              </div>

              <span className="hidden font-semibold tracking-wide text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.65)] sm:inline">
                {REEL_SLIDES[slideIdx].label}
              </span>
            </div>
          )}
        </div>
      </div>

      <span className="sr-only">{BRAND.hook}</span>
    </section>
  );
}
