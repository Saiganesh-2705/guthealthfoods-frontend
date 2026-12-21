import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import FlyLayer from './FlyLayer';
import ScrollToTop from './ScrollToTop';
import { whatsappHelloUrl } from '../lib/whatsapp';

// Shared shell for every public page.
export default function Layout() {
  const { pathname, hash } = useLocation();

  // Scroll to top on page change, or to the #section if the link has one.
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) return el.scrollIntoView({ behavior: 'smooth' });
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <div className="h-14 bg-cream" aria-hidden />
      <Footer />
      <CartDrawer />
      <FlyLayer />
      <ScrollToTop />

      {/* Floating WhatsApp quick-order button (bottom-left, matching reference) */}
      <a
        href={whatsappHelloUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat or order on WhatsApp"
        className="fixed bottom-5 left-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lift ring-2 ring-white transition hover:scale-105 hover:brightness-95 sm:bottom-6 sm:left-6"
      >
        <MessageCircle className="h-6 w-6 fill-white/15" />
      </a>
    </>
  );
}
