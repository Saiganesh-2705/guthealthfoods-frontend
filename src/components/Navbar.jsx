import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, NavLink } from 'react-router-dom';
import { Menu, MessageCircle, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../store/cartStore';
import { whatsappHelloUrl } from '../lib/whatsapp';
import ScrollProgress from './ui/ScrollProgress';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const open = useCart((s) => s.open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-forest/15 bg-white shadow-[0_8px_30px_-18px_rgba(26,67,20,0.35)]'
          : 'border-forest/10 bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        {/* Left: Brand mark */}
        <Link
          to="/"
          onClick={() => setMenu(false)}
          className="group flex shrink-0 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-forest-dark"
        >
          <img
            src="/images/logo.jpg"
            alt="Gut Health Foods logo"
            className="h-12 w-12 rounded-full bg-white object-cover shadow-sm ring-2 ring-gold/50 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="leading-tight">
            Gut Health
            <span className="hidden text-[#C45328] sm:inline"> Foods</span>
          </span>
        </Link>

        {/* Center: Clean route links with animated active pill */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-terra'
                    : 'text-forest-dark/80 hover:bg-sage/50 hover:text-forest-dark'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-terra/10"
                    />
                  )}
                  {l.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Pill Shop Now CTA + Cart + Mobile menu */}
        <div className="flex items-center gap-2">
          <Link
            to="/shop"
            className="hidden h-10 items-center gap-2 rounded-full bg-[#C45328] px-5 font-display text-sm font-bold text-cream shadow-sm transition hover:-translate-y-0.5 hover:bg-[#A6421D] hover:shadow-md sm:inline-flex"
          >
            <ShoppingBag className="h-4 w-4" />
            Shop Now
          </Link>

          <button
            id="cart-icon"
            onClick={open}
            aria-label={`Open cart, ${count} items`}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-forest/15 bg-white text-forest-dark shadow-sm transition hover:border-forest hover:bg-sage-soft"
          >
            <ShoppingBag className="h-4 w-4" />
            <AnimatePresence mode="popLayout">
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0.3 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 12 }}
                  className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-forest-dark shadow"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 bg-white text-forest-dark lg:hidden"
            onClick={() => setMenu((m) => !m)}
            aria-label="Toggle menu"
            aria-expanded={menu}
          >
            {menu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked progress bar */}
      <ScrollProgress />

      {/* Mobile slide-down menu */}
      <AnimatePresence>
        {menu && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-forest/10 bg-cream lg:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setMenu(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive ? 'bg-sage text-forest-dark' : 'text-forest-dark/85 hover:bg-sage/60'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/shop"
                  onClick={() => setMenu(false)}
                  className="btn-terra !px-4 !py-2.5 text-sm"
                >
                  <ShoppingBag className="h-4 w-4" /> Shop Now
                </Link>
                <a
                  href={whatsappHelloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green !px-4 !py-2.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
