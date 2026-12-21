import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Loader2, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import ProductImage from './ProductImage';
import { formatPrice } from '../lib/config';
import { api } from '../lib/api';
import { buildWhatsAppOrderUrl } from '../lib/whatsapp';
import { useCart } from '../store/cartStore';

const EMPTY_FORM = { name: '', phone: '', email: '', address: '', city: '', pincode: '', paymentMethod: 'COD' };

export default function CartDrawer() {
  const { items, isOpen, close, setQuantity, remove, switchVariant, clear } = useCart();
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0);

  const [step, setStep] = useState('cart'); // cart | details | done
  const [form, setForm] = useState(EMPTY_FORM);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');
  const [lastOrderSummary, setLastOrderSummary] = useState(null);

  // Lock scroll + Esc to close
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  // Reset the flow shortly after the drawer closes.
  useEffect(() => {
    if (isOpen) return;
    const t = setTimeout(() => {
      if (step === 'done') clear();
      setStep('cart');
      setError('');
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    setError('');
    try {
      const { paymentMethod, ...customer } = form;
      const res = await api.placeOrder({
        customer,
        paymentMethod,
        items: items.map((i) => ({ productId: i.productId, variantId: i.variantId, quantity: i.quantity })),
      });
      setOrderId(res.orderId);
      setLastOrderSummary({ items: [...items], customer, total });
      clear();
      setStep('done');
    } catch (err) {
      setError(err.message);
    } finally {
      setPlacing(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="overlay"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping cart"
            className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 32 }}
          >
            <header className="flex items-center justify-between border-b border-roast/10 px-5 py-4">
              {step === 'details' ? (
                <button onClick={() => setStep('cart')} className="flex items-center gap-2 font-display font-bold text-forest-dark">
                  <ArrowLeft className="h-5 w-5" /> Delivery details
                </button>
              ) : (
                <h2 className="flex items-center gap-2 text-xl font-bold"><ShoppingBag className="h-5 w-5" /> Your cart</h2>
              )}
              <button onClick={close} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full hover:bg-roast/10">
                <X className="h-5 w-5" />
              </button>
            </header>

            {step === 'done' ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300, damping: 14 }}>
                  <CheckCircle2 className="h-20 w-20 text-forest" />
                </motion.div>
                <h3 className="text-2xl font-extrabold">Order placed!</h3>
                <p className="text-sm text-roast/80">Your order ID is</p>
                <p className="rounded-xl bg-forest px-5 py-2 font-display text-xl font-bold tracking-wide text-gold">{orderId}</p>
                <p className="max-w-xs text-sm text-roast/80">We will call or WhatsApp you shortly to confirm delivery. Please keep this ID handy.</p>
                {lastOrderSummary && (
                  <a
                    href={`${buildWhatsAppOrderUrl(lastOrderSummary.items, lastOrderSummary.customer)}%0AOrder%20ID%3A%20${encodeURIComponent(orderId)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn w-full max-w-xs bg-[#25D366] text-white hover:brightness-95"
                  >
                    <MessageCircle className="h-5 w-5" /> Share Order on WhatsApp
                  </a>
                )}
                <button onClick={close} className="btn-green mt-1">Continue shopping</button>
              </div>
            ) : items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                <ShoppingBag className="h-14 w-14 text-roast/30" />
                <p className="font-display text-lg font-semibold">Your cart is empty</p>
                <p className="text-sm text-roast/70">Add a few roasted goodies and they will show up here.</p>
                <Link to="/shop" onClick={close} className="btn-green mt-2">Browse products</Link>
              </div>
            ) : step === 'cart' ? (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto p-4">
                  <AnimatePresence initial={false}>
                    {items.map((i) => (
                      <motion.li
                        key={i.key}
                        layout
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                        className="flex gap-3 rounded-2xl bg-white p-3 shadow-soft"
                      >
                        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                          <ProductImage product={{ name: i.name, image: i.image, category: i.category }} />
                        </div>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-display text-sm font-bold leading-tight text-forest-dark">{i.name}</p>
                            <button onClick={() => remove(i.key)} aria-label={`Remove ${i.name}`} className="text-roast/50 hover:text-red-600">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Live weight switching */}
                          <select
                            value={i.variantId}
                            onChange={(e) => switchVariant(i.key, e.target.value)}
                            aria-label={`Pack size for ${i.name}`}
                            className="mt-1.5 w-fit rounded-lg border border-roast/20 bg-cream px-2 py-1 text-xs font-semibold"
                          >
                            {i.variants.map((v) => (
                              <option key={v._id} value={v._id}>{v.label} — {formatPrice(v.price)}</option>
                            ))}
                          </select>

                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center rounded-full border border-roast/20">
                              <button aria-label="Decrease" onClick={() => setQuantity(i.key, i.quantity - 1)} className="grid h-7 w-7 place-items-center"><Minus className="h-3.5 w-3.5" /></button>
                              <span className="w-6 text-center text-sm font-semibold">{i.quantity}</span>
                              <button aria-label="Increase" onClick={() => setQuantity(i.key, i.quantity + 1)} className="grid h-7 w-7 place-items-center"><Plus className="h-3.5 w-3.5" /></button>
                            </div>
                            <motion.span key={i.price * i.quantity} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="font-display font-bold">
                              {formatPrice(i.price * i.quantity)}
                            </motion.span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>

                <footer className="space-y-3 border-t border-roast/10 bg-white p-4">
                  <div className="flex items-center justify-between font-display text-lg font-bold">
                    <span>Total</span><span>{formatPrice(total)}</span>
                  </div>
                  <button onClick={() => setStep('details')} className="btn-green w-full">Place Order (COD / Online)</button>
                  <a
                    href={buildWhatsAppOrderUrl(items)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn w-full bg-[#25D366] text-white hover:brightness-95"
                  >
                    <MessageCircle className="h-5 w-5" /> Order via WhatsApp
                  </a>
                  <p className="text-center text-xs text-roast/60">Delivery charges, if any, are confirmed when we contact you.</p>
                </footer>
              </>
            ) : (
              <form onSubmit={placeOrder} className="flex flex-1 flex-col overflow-y-auto">
                <div className="flex-1 space-y-3 p-5">
                  <input required className="input" placeholder="Full name" value={form.name} onChange={set('name')} autoComplete="name" />
                  <input required className="input" placeholder="Phone number" inputMode="tel" pattern="[0-9+\s\-]{10,15}" title="Enter a valid phone number" value={form.phone} onChange={set('phone')} autoComplete="tel" />
                  <input className="input" type="email" placeholder="Email (optional)" value={form.email} onChange={set('email')} autoComplete="email" />
                  <textarea required className="input min-h-24" placeholder="Full delivery address" value={form.address} onChange={set('address')} autoComplete="street-address" />
                  <div className="grid grid-cols-2 gap-3">
                    <input className="input" placeholder="City" value={form.city} onChange={set('city')} autoComplete="address-level2" />
                    <input className="input" placeholder="Pincode" inputMode="numeric" value={form.pincode} onChange={set('pincode')} autoComplete="postal-code" />
                  </div>

                  <fieldset className="grid grid-cols-2 gap-3 pt-1">
                    <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-roast-light">Payment</legend>
                    {[['COD', 'Cash on delivery'], ['ONLINE', 'Online (UPI link)']].map(([v, label]) => (
                      <label key={v} className={`cursor-pointer rounded-xl border-2 px-3 py-2.5 text-center text-sm font-semibold transition ${form.paymentMethod === v ? 'border-forest bg-forest-50' : 'border-roast/15'}`}>
                        <input type="radio" name="pay" className="sr-only" checked={form.paymentMethod === v} onChange={() => setForm((f) => ({ ...f, paymentMethod: v }))} />
                        {label}
                      </label>
                    ))}
                  </fieldset>
                  {form.paymentMethod === 'ONLINE' && (
                    <p className="rounded-lg bg-gold/20 p-3 text-xs">We will send you a payment link on WhatsApp after you place the order.</p>
                  )}
                  {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                </div>

                <footer className="space-y-3 border-t border-roast/10 bg-white p-4">
                  <div className="flex justify-between font-display text-lg font-bold"><span>Total</span><span>{formatPrice(total)}</span></div>
                  <button type="submit" disabled={placing} className="btn-green w-full">
                    {placing ? <><Loader2 className="h-5 w-5 animate-spin" /> Placing order…</> : 'Confirm order'}
                  </button>
                </footer>
              </form>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
