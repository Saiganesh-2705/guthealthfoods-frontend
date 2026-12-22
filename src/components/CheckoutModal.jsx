import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
  Truck,
  X,
} from 'lucide-react';
import { CHECKOUT_CONFIG, formatPrice } from '../lib/config';
import {
  INDIAN_STATES,
  calcOrderTotals,
  detectStateFromPincode,
} from '../lib/checkout';
import { buildWhatsAppOrderUrl } from '../lib/whatsapp';

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  address: '',
  pincode: '',
  city: '',
  state: '',
};

// Sleek 2-column centered Checkout Modal inspired by saraswathicashews.com,
// fully responsive with auto-detected Indian state, GST (5%), weight & delivery breakdown.
export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  initialPincode = '',
  onProceedToPayment,
}) {
  const [form, setForm] = useState({
    ...EMPTY_FORM,
    pincode: initialPincode,
    state: detectStateFromPincode(initialPincode) || '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      pincode: initialPincode,
      state: detectStateFromPincode(initialPincode) || prev.state,
    }));
  }, [initialPincode]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const summary = calcOrderTotals(items, form.pincode);

  const setField = (key) => (e) => {
    const val = e.target.value;
    setError('');
    if (key === 'pincode') {
      const digits = val.replace(/\D/g, '').slice(0, 6);
      const detected = detectStateFromPincode(digits);
      setForm((prev) => ({
        ...prev,
        pincode: digits,
        state: detected || prev.state,
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [key]: val }));
  };

  const handlePayOnline = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setError('Please enter your full name.');
    if (!/^[+\d\s-]{10,15}$/.test(form.phone.trim())) {
      return setError('Please enter a valid 10-digit mobile number.');
    }
    if (!form.address.trim()) return setError('Please enter your full delivery address.');
    if (form.pincode.length !== 6) return setError('Please enter a valid 6-digit pincode.');
    if (!form.city.trim()) return setError('Please enter your city.');
    if (!form.state) return setError('Please select your state.');
    onProceedToPayment(form, summary);
  };

  const waUrl = buildWhatsAppOrderUrl(items, form, summary);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="checkout-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Checkout"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="relative max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-forest/10 bg-white/95 px-6 py-4 backdrop-blur sm:px-7 sm:py-5">
              <div>
                <h2 className="flex items-center gap-2 font-display text-xl font-extrabold text-[#1E5C22] sm:text-2xl">
                  <CreditCard className="h-5 w-5" />
                  Checkout
                </h2>
                <p className="mt-0.5 text-xs text-roast/70 sm:text-sm">
                  Complete your order securely with UPI, Cards, Netbanking, Wallet or COD.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setForm({ ...EMPTY_FORM });
                    setError('');
                  }}
                  className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-roast/70 transition hover:bg-cream-warm hover:text-forest-dark"
                >
                  Clear form
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close checkout"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream-warm text-forest-dark transition hover:bg-forest/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <form onSubmit={handlePayOnline} className="p-5 sm:p-7" noValidate>
              <div className="grid gap-6 md:grid-cols-12">
                {/* Left: Delivery form */}
                <div className="space-y-3.5 md:col-span-7">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-forest-dark">
                      Full Name <span className="text-[#C45328]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={setField('name')}
                      placeholder="Enter your full name"
                      autoComplete="name"
                      className="input"
                    />
                  </div>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-forest-dark">
                        Phone Number <span className="text-[#C45328]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        inputMode="tel"
                        value={form.phone}
                        onChange={setField('phone')}
                        placeholder="10-digit mobile"
                        autoComplete="tel"
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-forest-dark">
                        Email <span className="font-normal text-roast/55">(optional)</span>
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={setField('email')}
                        placeholder="Email for invoice"
                        autoComplete="email"
                        className="input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-forest-dark">
                      Delivery Address <span className="text-[#C45328]">*</span>
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={setField('address')}
                      placeholder="House no, street, landmark, area"
                      autoComplete="street-address"
                      className="input min-h-[76px] resize-y"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-forest-dark">
                        Pincode <span className="text-[#C45328]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        inputMode="numeric"
                        value={form.pincode}
                        onChange={setField('pincode')}
                        placeholder="600113"
                        autoComplete="postal-code"
                        className="input"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-forest-dark">
                        City <span className="text-[#C45328]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={setField('city')}
                        placeholder="City"
                        autoComplete="address-level2"
                        className="input"
                      />
                    </div>

                    <div className="col-span-2 sm:col-span-1">
                      <label className="mb-1 block text-xs font-bold text-forest-dark">
                        State <span className="text-[#C45328]">*</span>
                      </label>
                      <select
                        required
                        value={form.state}
                        onChange={setField('state')}
                        className="input"
                      >
                        <option value="">Select</option>
                        {INDIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Right: Order Summary panel */}
                <div className="flex flex-col rounded-2xl border border-forest/10 bg-[#F8F5EE] p-4 sm:p-5 md:col-span-5">
                  <h3 className="font-display text-sm font-extrabold text-forest-dark">
                    Order Summary
                  </h3>

                  <ul className="mt-3 max-h-36 space-y-2 overflow-y-auto border-b border-roast/10 pb-3 text-xs">
                    {items.map((item) => (
                      <li key={item.key} className="flex justify-between gap-2 text-roast/90">
                        <span className="min-w-0">
                          <strong className="text-forest-dark">{item.quantity}×</strong>{' '}
                          {item.name} ({item.variantLabel})
                        </span>
                        <span className="shrink-0 font-semibold text-forest-dark">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-3 space-y-1.5 text-xs text-roast/80">
                    <div className="flex justify-between">
                      <dt>Subtotal</dt>
                      <dd className="font-semibold text-forest-dark">
                        {formatPrice(summary.subtotal)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Total Weight</dt>
                      <dd className="font-semibold text-forest-dark">
                        {summary.totalWeightKg} kg
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>GST (5%)</dt>
                      <dd className="font-semibold text-forest-dark">
                        {formatPrice(summary.gst)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Delivery ({summary.zone})</dt>
                      <dd className="font-semibold text-[#1E5C22]">
                        {summary.deliveryCharge === 0 ? 'FREE' : formatPrice(summary.deliveryCharge)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-3 flex items-baseline justify-between border-t border-roast/15 pt-3">
                    <span className="font-display text-base font-extrabold text-forest-dark">
                      Total
                    </span>
                    <span className="font-display text-xl font-extrabold text-[#1E5C22]">
                      {formatPrice(summary.total)}
                    </span>
                  </div>

                  {/* Free shipping hint */}
                  <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[11px] font-medium text-forest-dark">
                    <Truck className="h-3.5 w-3.5 shrink-0 text-[#1E5C22]" />
                    {summary.qualifiesFree ? (
                      <span>Unlocked free delivery on this order!</span>
                    ) : (
                      <span>
                        Add {formatPrice(summary.freeShippingRemaining)} more for free delivery (above{' '}
                        {formatPrice(CHECKOUT_CONFIG.freeShippingThreshold)})
                      </span>
                    )}
                  </div>

                  {/* Trust seal */}
                  <div className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-roast/70">
                    <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E5C22]" />
                    <span>
                      Secure payments: UPI (GPay, PhonePe, Paytm), Cards, Netbanking, Wallets &amp; Cash on Delivery.
                    </span>
                  </div>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700"
                >
                  {error}
                </p>
              )}

              {/* Bottom action buttons matching reference */}
              <div className="mt-5 space-y-2.5">
                <button
                  type="submit"
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2E7D32] px-5 font-display text-sm font-bold text-white shadow-sm transition hover:bg-[#1E5C22]"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Pay Online — UPI / Cards / Netbanking / Wallet
                </button>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-forest/20 bg-white px-5 font-display text-sm font-semibold text-forest-dark transition hover:border-forest hover:bg-[#EEF4EC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  Order via WhatsApp
                </a>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
