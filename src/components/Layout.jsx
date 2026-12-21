import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import FlyLayer from './FlyLayer';
import ScrollToTop from './ScrollToTop';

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
    </>
  );
}
