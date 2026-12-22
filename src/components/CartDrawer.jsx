import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CreditCard,
  Info,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import ProductImage from './ProductImage';
import CheckoutModal from './CheckoutModal';
import PaymentModal from './PaymentModal';
import { CHECKOUT_CONFIG, formatPrice } from '../lib/config';
import { calcOrderTotals } from '../lib/checkout';
import { useCart } from '../store/cartStore';

// Upgraded Cart Drawer matching saraswathicashews.com:
// standing pouch thumbnails, Delivery Pincode input, Total Weight, GST (5%),
// Delivery Charge, free-shipping progress bar, Proceed to Checkout modal & Payment Options modal.
export default function CartDrawer() {
  const { items, isOpen, close, setQuantity, remove, switchVariant, clear } = useCart();
  const [pincode, setPincode] = useState('');
  const [pincodeError, setPincodeError] = useState('');
  const [stage, setStage] = useState('none'); // none | checkout | payment
  const [checkoutResetKey, setCheckoutResetKey] = useState(0);
  const [checkoutData, setCheckoutData] = useState({ customer: null, summary: null });
  const pinRef = useRef(null);

  const summary = calcOrderTotals(items, pincode);
  const progressPct = Math.min(
    100,
    Math.round((summary.subtotal / CHECKOUT_CONFIG.freeShippingThreshold) * 100)
  );

  // Lock page scroll + Esc to close drawer when no nested modal is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape' && stage === 'none') close();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, stage, close]);

  const openCheckout = () => {
    const clean = pincode.replace(/\D/g, '');
    if (clean.length !== 6) {
      setPincodeError('Please enter a valid 6-digit delivery pincode to proceed.');
      pinRef.current?.focus();
      return;
    }
    setPincodeError('');
    setStage('checkout');
  };

  const handleProceedToPayment = (customer, computedSummary) => {
    setCheckoutData({ customer, summary: computedSummary });
    setStage('payment');
  };

  const resetCheckoutState = () => {
    setPincode('');
    setPincodeError('');
    setCheckoutData({ customer: null, summary: null });
    setCheckoutResetKey((k) => k + 1);
  };

  const handleClearCart = () => {
    clear();
    resetCheckoutState();
  };

  const handleOrderComplete = () => {
    clear();
    resetCheckoutState();
  };

  const closeAllModals = () => {
    setStage('none');
    close();
  };

  return (
    <>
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
              className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-white shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 32 }}
            >
              {/* Header */}
              <header className="flex items-center justify-between border-b border-roast/10 px-5 py-4">
                <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#1E5C22]">
                  <ShoppingBag className="h-5 w-5" /> Your Cart
                </h2>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close cart"
                  className="grid h-9 w-9 place-items-center rounded-full bg-cream-warm text-forest-dark transition hover:bg-forest/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </header>

              {items.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
                  <ShoppingBag className="h-14 w-14 text-roast/25" />
                  <p className="font-display text-lg font-bold text-forest-dark">
                    Your cart is empty
                  </p>
                  <p className="text-sm text-roast/70">
                    Add a few dry-roasted pouches and they will show up here.
                  </p>
                  <Link to="/shop" onClick={close} className="btn-green mt-2">
                    Browse products
                  </Link>
                </div>
              ) : (
                <>
                  {/* Free delivery progress meter */}
                  <div className="border-b border-roast/10 bg-[#F4F8F2] px-5 py-3">
                    <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-forest-dark">
                      <span className="inline-flex items-center gap-1.5">
                        <Truck className="h-3.5 w-3.5 text-[#1E5C22]" />
                        {summary.qualifiesFree
                          ? 'You unlocked FREE delivery!'
                          : `Add ${formatPrice(summary.freeShippingRemaining)} more for FREE delivery`}
                      </span>
                      <span>{progressPct}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-forest/15">
                      <motion.div
                        initial={false}
                        animate={{ width: `${progressPct}%` }}
                        transition={{ duration: 0.45 }}
                        className="h-full rounded-full bg-[#2E7D32]"
                      />
                    </div>
                  </div>

                  {/* Line items */}
                  <ul className="flex-1 space-y-3 overflow-y-auto p-4">
                    <AnimatePresence initial={false}>
                      {items.map((i) => (
                        <motion.li
                          key={i.key}
                          layout
                          initial={{ opacity: 0, x: 30 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }}
                          className="flex gap-3 rounded-2xl border border-roast/10 bg-[#FBF9F4] p-3"
                        >
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-forest/5">
                            <ProductImage
                              product={{ name: i.name, image: i.image, category: i.category }}
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col">
                            <div className="flex items-start justify-between gap-2">
                              <p className="font-display text-sm font-bold leading-tight text-forest-dark">
                                {i.name}
                              </p>
                              <button
                                type="button"
                                onClick={() => remove(i.key)}
                                aria-label={`Remove ${i.name}`}
                                className="text-roast/45 transition hover:text-red-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <select
                              value={i.variantId}
                              onChange={(e) => switchVariant(i.key, e.target.value)}
                              aria-label={`Pack size for ${i.name}`}
                              className="mt-1 w-fit rounded-lg border border-roast/15 bg-white px-2 py-0.5 text-[11px] font-semibold text-forest-dark"
                            >
                              {i.variants.map((v) => (
                                <option key={v._id} value={v._id}>
                                  {v.label} — {formatPrice(v.price)}
                                </option>
                              ))}
                            </select>

                            <p className="mt-1 text-[11px] font-semibold text-[#1E5C22]">
                              {formatPrice(i.price)} × {i.quantity} ={' '}
                              {formatPrice(i.price * i.quantity)}
                            </p>

                            <div className="mt-1.5 flex items-center rounded-lg border border-roast/20 bg-white w-fit">
                              <button
                                type="button"
                                aria-label="Decrease quantity"
                                onClick={() => setQuantity(i.key, i.quantity - 1)}
                                className="grid h-7 w-7 place-items-center text-forest-dark hover:bg-forest/5"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold text-forest-dark">
                                {i.quantity}
                              </span>
                              <button
                                type="button"
                                aria-label="Increase quantity"
                                onClick={() => setQuantity(i.key, i.quantity + 1)}
                                className="grid h-7 w-7 place-items-center text-forest-dark hover:bg-forest/5"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {/* Sticky summary + pincode + Proceed to Checkout */}
                  <footer className="space-y-3 border-t border-roast/10 bg-white px-5 py-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-roast/80">
                      <span>Subtotal</span>
                      <span className="font-bold text-forest-dark">
                        {formatPrice(summary.subtotal)}
                      </span>
                    </div>

                    <div>
                      <label
                        htmlFor="cart-pincode"
                        className="mb-1 block text-xs font-bold text-forest-dark"
                      >
                        Delivery Pincode <span className="text-[#C45328]">*</span>
                      </label>
                      <input
                        ref={pinRef}
                        id="cart-pincode"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '').slice(0, 6);
                          setPincode(digits);
                          if (pincodeError && digits.length === 6) setPincodeError('');
                        }}
                        placeholder="Enter 6-digit pincode"
                        aria-invalid={!!pincodeError}
                        className={`input !py-2 text-xs ${
                          pincodeError
                            ? '!border-red-500 ring-2 ring-red-100 focus:!border-red-500 focus:!ring-red-200'
                            : ''
                        }`}
                      />
                      {pincodeError && (
                        <p role="alert" className="mt-1 text-[11px] font-semibold text-red-600">
                          {pincodeError}
                        </p>
                      )}
                    </div>

                    <dl className="space-y-1 text-xs text-roast/80">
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
                        <dt>Delivery Charge ({summary.zone})</dt>
                        <dd className="font-semibold text-[#1E5C22]">
                          {summary.deliveryCharge === 0
                            ? 'FREE'
                            : formatPrice(summary.deliveryCharge)}
                        </dd>
                      </div>
                    </dl>

                    <p className="flex items-start gap-1.5 text-[10px] leading-snug text-roast/65">
                      <Info className="mt-0.5 h-3 w-3 shrink-0" />
                      Actual delivery cost is calculated based on your pincode &amp; total weight.
                    </p>

                    <div className="flex items-baseline justify-between border-t border-roast/10 pt-2">
                      <span className="font-display text-base font-extrabold text-forest-dark">
                        Total
                      </span>
                      <span className="font-display text-xl font-extrabold text-[#1E5C22]">
                        {formatPrice(summary.total)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={openCheckout}
                      className={`flex h-11 w-full items-center justify-center gap-2 rounded-xl font-display text-sm font-bold text-white shadow-sm transition ${
                        pincode.length === 6
                          ? 'bg-[#2E7D32] hover:bg-[#1E5C22]'
                          : 'bg-[#2E7D32]/65 hover:bg-[#2E7D32]'
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      Proceed to Checkout
                    </button>

                    <button
                      type="button"
                      onClick={handleClearCart}
                      className="flex h-9 w-full items-center justify-center gap-1.5 rounded-xl border border-roast/20 bg-white text-xs font-semibold text-roast/80 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Clear Cart
                    </button>
                  </footer>
                </>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <CheckoutModal
        key={checkoutResetKey}
        isOpen={stage === 'checkout'}
        onClose={() => setStage('none')}
        items={items}
        initialPincode={pincode}
        onProceedToPayment={handleProceedToPayment}
      />

      <PaymentModal
        isOpen={stage === 'payment'}
        onClose={closeAllModals}
        onBack={() => setStage('checkout')}
        onOrderComplete={handleOrderComplete}
        items={items}
        customer={checkoutData.customer}
        summary={checkoutData.summary || summary}
      />
    </>
  );
}
