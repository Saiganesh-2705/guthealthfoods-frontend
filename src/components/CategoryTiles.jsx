import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Gift, Sparkles } from 'lucide-react';
import { FadeUp } from './Motion';
import TiltCard3D from './ui/TiltCard3D';

const TILES = [
  {
    to: '/shop?category=roasted',
    title: 'Roasted Nuts & Mixes',
    note: 'Crunchy, oil-free, ready to eat',
    image: '/images/cat-roasted.jpg',
  },
  {
    to: '/shop?category=laddu',
    title: 'No-Sugar Laddus',
    note: 'Sweetened only by soft dates',
    image: '/images/cat-laddu.jpg',
  },
  {
    to: '/shop?category=sprouted',
    title: 'Sprouted Mixes',
    note: 'Light & easy on the stomach',
    image: '/images/cat-sprouted.jpg',
  },
  {
    to: '/shop',
    title: 'Seed Blends',
    note: 'Flax, pumpkin & daily fibre',
    image: '/images/cat-seeds.jpg',
  },
];

const FEATURED = [
  {
    to: '/contact?topic=bulk',
    badge: 'Hand-packed',
    title: 'Festive & Wellness Gift Boxes',
    text: 'Eco-kraft hampers tied with twine — made for weddings, teams & family celebrations.',
    image: '/images/cat-giftbox.jpg',
    cta: 'Plan a Gift Box',
    Icon: Gift,
    wide: true,
  },
  {
    to: '/shop',
    badge: 'Fresh batch',
    title: 'Everyday Starter Picks',
    text: 'Browse our complete shelf of small-batch roasted snacks and date laddus.',
    image: '/images/gallery-packing.jpg',
    cta: 'Explore All',
    Icon: Sparkles,
    wide: false,
  },
];

export default function CategoryTiles() {
  return (
    <section id="categories" className="relative bg-cream py-16 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'radial-gradient(circle at 20px 20px, #1A4314 1.5px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="container-x relative">
        <FadeUp className="mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-[0.18em] text-terra">
              Shop by Category
            </p>
            <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">
              What are you craving today?
            </h2>
          </div>
          <p className="max-w-xs text-sm text-roast/75">
            Hover to tilt, tap any shelf to browse small-batch packs.
          </p>
        </FadeUp>

        {/* 4 photographic 3D-tilt category cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map((tile, i) => (
            <motion.div
              key={tile.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TiltCard3D maxTilt={9} className="rounded-[1.75rem]">
                <Link
                  to={tile.to}
                  className="group relative flex aspect-[4/4.4] w-full flex-col justify-end overflow-hidden rounded-[1.75rem] bg-forest-dark p-5 text-cream shadow-soft transition-shadow duration-300 hover:shadow-lift sm:p-6"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <img
                    src={tile.image}
                    alt={tile.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/30 to-transparent" />

                  <div className="relative" style={{ transform: 'translateZ(34px)' }}>
                    <h3 className="font-display text-xl font-extrabold leading-tight !text-cream sm:text-[22px]">
                      {tile.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-cream/85 sm:text-[13px]">
                      {tile.note}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-terra px-4 py-2 font-display text-xs font-bold text-cream shadow-md transition-all duration-300 group-hover:bg-gold group-hover:text-forest-dark">
                      Shop Now
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        {/* Second editorial row: Categories New / Gifting */}
        <div className="mt-14">
          <FadeUp className="mb-6 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              Fresh Drops &amp; Gifting
            </h3>
            <span className="hidden text-xs font-semibold uppercase tracking-widest text-forest/60 sm:inline">
              Made to share
            </span>
          </FadeUp>

          <div className="grid gap-5 md:grid-cols-12">
            {FEATURED.map(({ to, badge, title, text, image, cta, Icon, wide }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={wide ? 'md:col-span-7' : 'md:col-span-5'}
              >
                <TiltCard3D maxTilt={5} className="rounded-[2rem]">
                  <Link
                    to={to}
                    className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[2rem] bg-forest-dark p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift sm:min-h-[290px] sm:justify-center sm:p-8 lg:p-10"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <img
                      src={image}
                      alt={title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/45 to-forest-dark/15 sm:bg-gradient-to-r sm:from-forest-dark/90 sm:via-forest-dark/55 sm:to-transparent" />

                    <div className="relative" style={{ transform: 'translateZ(30px)' }}>
                      <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-forest-dark backdrop-blur">
                        <Icon className="h-3.5 w-3.5 text-terra" />
                        {badge}
                      </span>
                      <h4 className="max-w-sm font-display text-2xl font-extrabold leading-tight !text-cream sm:text-[28px]">
                        {title}
                      </h4>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/85">{text}</p>
                      <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 font-display text-xs font-bold text-forest-dark shadow-soft transition-colors group-hover:bg-cream">
                        {cta}
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
