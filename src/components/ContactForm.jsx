import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { api } from '../lib/api';
import FloatingField from './ui/FloatingField';

const EMPTY = { name: '', phone: '', email: '', city: '', message: '' };

// Material-inspired floating-label form that saves to MongoDB via POST /api/contact.
export default function ContactForm({ topic = 'general' }) {
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState({ busy: false, done: false, error: '' });
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: '' });
    try {
      await api.sendContact({ ...f, topic });
      setF(EMPTY);
      setState({ busy: false, done: true, error: '' });
    } catch (err) {
      setState({ busy: false, done: false, error: err.message });
    }
  };

  if (state.done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid place-items-center gap-3 rounded-3xl border border-forest/15 bg-sage-soft p-10 text-center shadow-soft"
      >
        <CheckCircle2 className="h-14 w-14 text-forest" />
        <h3 className="text-2xl font-extrabold">Message sent!</h3>
        <p className="max-w-sm text-sm leading-relaxed text-roast/80">
          Thank you for reaching out. Our kitchen team will call or WhatsApp you soon.
        </p>
        <button
          type="button"
          onClick={() => setState({ busy: false, done: false, error: '' })}
          className="btn-outline mt-2"
        >
          Send another
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FloatingField
          label="Name"
          required
          autoComplete="name"
          value={f.name}
          onChange={set('name')}
        />
        <FloatingField
          label="Mobile number"
          type="tel"
          required
          autoComplete="tel"
          value={f.phone}
          onChange={set('phone')}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FloatingField
          label="Email"
          type="email"
          autoComplete="email"
          value={f.email}
          onChange={set('email')}
        />
        <FloatingField
          label="City / District"
          autoComplete="address-level2"
          value={f.city}
          onChange={set('city')}
        />
      </div>

      <FloatingField
        label={topic === 'bulk' ? 'What do you need? (items, quantity, date)' : 'Message'}
        required
        multiline
        rows={3}
        value={f.message}
        onChange={set('message')}
      />

      {state.error && (
        <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <button className="btn-green !rounded-xl !px-8" disabled={state.busy}>
        {state.busy ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Submit
          </>
        )}
      </button>
    </form>
  );
}
