import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND } from '../lib/config';
import { api } from '../lib/api';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const subscribe = async (e) => {
    e.preventDefault();
    try {
      const r = await api.subscribe(email);
      setMsg(r.message);
      setEmail('');
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <footer id="contact" className="relative bg-forest-dark pt-44 text-cream sm:pt-28">
      {/* WhatsApp banner: yellow on green, overlapping the section above */}
      <div className="container-x absolute inset-x-0 -top-14 mx-auto">
        <a
          href={BRAND.whatsappOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-between gap-3 rounded-3xl bg-gold px-6 py-6 text-center text-forest-dark shadow-lift transition hover:bg-gold-deep sm:flex-row sm:text-left"
        >
          <div>
            <p className="font-display text-xl font-extrabold sm:text-2xl">WhatsApp Orders to 9345751785</p>
            <p className="text-sm font-medium">Tap to message us. We reply fast!</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 font-display font-semibold text-gold">
            <MessageCircle className="h-5 w-5" /> Order now
          </span>
        </a>
      </div>

      <div className="container-x grid gap-10 pb-10 md:grid-cols-3">
        <div>
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src="/images/logo.jpg"
              alt={BRAND.name}
              className="h-14 w-14 rounded-full bg-white object-cover shadow-md ring-2 ring-gold/60"
            />
            <h3 className="text-xl font-extrabold !text-gold">{BRAND.name}</h3>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-cream/75">{BRAND.hook}</p>
          <div className="mt-4 flex gap-3">
            <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 hover:bg-gold hover:text-forest-dark"><Instagram className="h-5 w-5" /></a>
            <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 hover:bg-gold hover:text-forest-dark"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-display font-bold !text-cream">Explore</h4>
          <div className="flex flex-wrap gap-x-5 gap-y-2 pb-3 text-cream/80">
            <Link to="/shop" className="hover:text-gold">Shop</Link>
            <Link to="/about" className="hover:text-gold">Our Story</Link>
            <Link to="/contact" className="hover:text-gold">Contact</Link>
            <Link to="/contact?topic=bulk" className="hover:text-gold">Bulk orders</Link>
          </div>
          <h4 className="font-display font-bold !text-cream">Customer care</h4>
          <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 text-cream/80 hover:text-gold"><Mail className="h-4 w-4" />{BRAND.email}</a>
          <a href="tel:+919345751785" className="flex items-center gap-2 text-cream/80 hover:text-gold"><Phone className="h-4 w-4" />{BRAND.displayPhone}</a>
          <a href={BRAND.whatsappCatalogUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-cream/80 hover:text-gold"><MessageCircle className="h-4 w-4" />View our WhatsApp catalog</a>
        </div>

        <form onSubmit={subscribe} className="text-sm">
          <h4 className="font-display font-bold !text-cream">Get offers & new flavours</h4>
          <div className="mt-3 flex gap-2">
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" aria-label="Email address" className="input !border-transparent !text-roast" />
            <button className="btn-gold !px-4">Join</button>
          </div>
          {msg && <p className="mt-2 text-xs text-gold" role="status">{msg}</p>}
        </form>
      </div>

      <div className="border-t border-cream/10 py-5 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {BRAND.name}. All rights reserved. ·{' '}
        <Link to="/admin" className="hover:text-gold">Admin</Link>
      </div>
    </footer>
  );
}
