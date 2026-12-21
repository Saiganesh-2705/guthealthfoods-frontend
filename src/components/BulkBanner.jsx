import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  HeartHandshake,
  Leaf,
  MessageCircle,
  Package,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { whatsappHelloUrl } from '../lib/whatsapp';
import TiltCard3D from './ui/TiltCard3D';

const PERKS = [
  { Icon: Package, label: 'From 20 boxes' },
  { Icon: Gift, label: 'Custom note cards' },
  { Icon: Leaf, label: 'Zero-oil fresh packs' },
];

// Full wavy-edged bulk & corporate orders showcase featuring a layered 3D smartphone mockup
// with Gut Health Foods' live logo + popping gift hamper card (responsive across all devices).
export default function BulkBanner() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [32, -26]);
  const hamperY = useTransform(scrollYProgress, [0, 1], [18, -38]);

  return (
    <section
      id="bulk-orders"
      ref={ref}
      className="relative overflow-x-clip bg-cream py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle botanical background sketch dots */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 24px 24px, #1A4314 1.5px, transparent 0)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container-x relative">
        <div className="relative">
          {/* Top organic cloud wave */}
          <svg
            aria-hidden
            viewBox="0 0 1200 44"
            preserveAspectRatio="none"
            className="block h-6 w-full sm:h-9"
            fill="#DCEBD6"
          >
            <path d="M0,44 C55,6 115,6 170,26 C225,44 290,4 350,22 C410,40 475,4 535,24 C595,42 660,6 720,22 C780,40 845,4 905,22 C965,40 1030,6 1090,24 C1145,40 1180,18 1200,14 L1200,44 L0,44 Z" />
          </svg>

          {/* Main scalloped sage body */}
          <div className="relative rounded-none bg-[#DCEBD6] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Soft inner decorative ring */}
            <svg
              aria-hidden
              className="pointer-events-none absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 text-forest/[0.06]"
              viewBox="0 0 240 240"
              fill="none"
            >
              <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 8" />
              <path d="M120 42C146 82 156 122 120 198C84 122 94 82 120 42Z" stroke="currentColor" strokeWidth="1.5" />
            </svg>

            <div className="relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
              {/* Left: warm bold copy + CTAs */}
              <div className="text-center lg:col-span-6 lg:text-left">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-1.5 font-display text-xs font-bold uppercase tracking-wider text-forest shadow-sm">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#C45328]" />
                  Bulk &amp; Corporate Orders
                </span>

                <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[#C45328] sm:text-4xl lg:text-[48px]">
                  For Bulk bookings and Corporate orders
                </h2>

                <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-roast/85 sm:text-base lg:mx-0">
                  Skip the sugary sweets box. We pack dry-roasted nut jars, seed blends, and date laddus fresh to order for office teams, weddings, return gifts, and festive hampers.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                  {PERKS.map(({ Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-forest/15 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-forest-dark shadow-sm"
                    >
                      <Icon className="h-3.5 w-3.5 text-forest" />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                  <Link
                    to="/contact?topic=bulk"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C45328] px-7 py-3.5 font-display text-sm font-bold text-white shadow-lift transition hover:-translate-y-0.5 hover:bg-[#A6421D]"
                  >
                    Contact Us
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={whatsappHelloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Quote
                  </a>
                </div>
              </div>

              {/* Right: Layered 3D smartphone + popping gift hamper visual breaking out of the wave */}
              <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center lg:col-span-6 lg:-my-28 lg:max-w-none">
                <TiltCard3D maxTilt={6} glare={false} className="w-full max-w-[480px]">
                  <div className="relative mx-auto flex min-h-[380px] items-center justify-end sm:min-h-[430px]">
                    {/* Background 3D tilted smartphone showing Gut Health Foods app */}
                    <motion.div
                      style={reduce ? undefined : { y: phoneY }}
                      className="relative z-10 w-[205px] rotate-[4deg] rounded-[2.6rem] border-[7px] border-[#18181b] bg-white p-2.5 shadow-[0_32px_60px_-18px_rgba(20,54,15,0.45)] sm:w-[235px]"
                    >
                      {/* Phone speaker notch */}
                      <div className="mx-auto mb-2 h-4 w-20 rounded-full bg-[#18181b]" aria-hidden />

                      {/* Phone screen content */}
                      <div className="overflow-hidden rounded-[1.8rem] bg-[#FDFBF7] pb-4 text-center">
                        <div className="flex flex-col items-center bg-[#E4EFE0] px-3 pb-4 pt-5">
                          <img
                            src="/images/logo.jpg"
                            alt="Gut Health Foods"
                            className="h-14 w-14 rounded-full bg-white object-cover shadow-md ring-2 ring-gold"
                          />
                          <p className="mt-2 font-display text-sm font-extrabold leading-tight text-forest-dark">
                            Gut Health Foods
                          </p>
                          <p className="text-[10px] font-medium text-roast/70">
                            Oil-free · Small batch
                          </p>
                        </div>

                        <div className="space-y-2 px-3 pt-3">
                          <div className="flex items-center justify-between rounded-xl bg-white px-2.5 py-2 text-left shadow-sm ring-1 ring-forest/5">
                            <div>
                              <p className="font-display text-[11px] font-bold text-forest-dark">
                                Corporate Hamper
                              </p>
                              <p className="text-[9px] text-roast/65">Custom ribbon &amp; card</p>
                            </div>
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-forest" />
                          </div>

                          <div className="flex items-center justify-between rounded-xl bg-white px-2.5 py-2 text-left shadow-sm ring-1 ring-forest/5">
                            <div>
                              <p className="font-display text-[11px] font-bold text-forest-dark">
                                Wedding Favours
                              </p>
                              <p className="text-[9px] text-roast/65">Jars &amp; kraft pouches</p>
                            </div>
                            <Sparkles className="h-4 w-4 shrink-0 text-gold-deep" />
                          </div>

                          <div className="mt-2 flex items-center justify-center gap-1.5 rounded-full bg-[#1A4314] py-2 font-display text-[11px] font-bold text-gold shadow">
                            <ShoppingBag className="h-3 w-3" />
                            Order Bulk Now
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Foreground popping hamper card overlapping the phone */}
                    <motion.div
                      style={reduce ? undefined : { y: hamperY, transform: 'translateZ(48px)' }}
                      className="absolute bottom-4 left-0 z-20 w-[62%] max-w-[270px] -rotate-[4deg] sm:bottom-8 sm:w-[58%]"
                    >
                      <div className="overflow-hidden rounded-[1.75rem] border-4 border-white bg-[#E4EFE0] shadow-[0_28px_55px_-16px_rgba(20,54,15,0.5)]">
                        <img
                          src="/images/bulk-hamper.jpg"
                          alt="Curated eco-kraft corporate wellness gift hampers"
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                        <div className="flex items-center justify-between bg-white px-3.5 py-2.5">
                          <div>
                            <p className="font-display text-xs font-extrabold text-forest-dark">
                              Custom Gift Box
                            </p>
                            <p className="text-[10px] font-medium text-roast/70">
                              Packed fresh to order
                            </p>
                          </div>
                          <span className="grid h-7 w-7 place-items-center rounded-full bg-[#C45328] text-white">
                            <Gift className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>

                    {/* Floating Zero Oil stamp */}
                    <motion.div
                      animate={reduce ? undefined : { rotate: [4, -4, 4], y: [0, -5, 0] }}
                      transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                      className="absolute -right-2 top-3 z-30 flex h-16 w-16 flex-col items-center justify-center rounded-full border-2 border-dashed border-forest/35 bg-gold text-center text-forest-dark shadow-lg sm:right-0 sm:top-0 sm:h-[74px] sm:w-[74px]"
                    >
                      <span className="font-display text-[10px] font-extrabold uppercase leading-none">
                        Zero
                      </span>
                      <span className="font-display text-sm font-extrabold leading-tight">Oil</span>
                      <span className="text-[9px] font-bold uppercase leading-none opacity-80">
                        100% real
                      </span>
                    </motion.div>

                    {/* Floating live reply pill */}
                    <motion.div
                      animate={reduce ? undefined : { y: [0, -6, 0] }}
                      transition={{ repeat: Infinity, duration: 3.8, delay: 0.4, ease: 'easeInOut' }}
                      className="absolute left-2 top-6 z-30 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[11px] font-bold text-forest-dark shadow-lg ring-1 ring-forest/10 sm:left-4 sm:top-10"
                    >
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-forest opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-forest" />
                      </span>
                      Fast quote in 2 hrs
                    </motion.div>
                  </div>
                </TiltCard3D>
              </div>
            </div>
          </div>

          {/* Bottom organic cloud wave */}
          <svg
            aria-hidden
            viewBox="0 0 1200 44"
            preserveAspectRatio="none"
            className="block h-6 w-full rotate-180 sm:h-9"
            fill="#DCEBD6"
          >
            <path d="M0,44 C55,6 115,6 170,26 C225,44 290,4 350,22 C410,40 475,4 535,24 C595,42 660,6 720,22 C780,40 845,4 905,22 C965,40 1030,6 1090,24 C1145,40 1180,18 1200,14 L1200,44 L0,44 Z" />
          </svg>
        </div>
      </div>
    </section>
  );
}
