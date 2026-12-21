import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ImagePlus, Loader2, LogOut, Package, Plus, Save, Trash2, X } from 'lucide-react';
import { api, getToken, imageSrc, setToken } from '../lib/api';
import { CATEGORIES, formatPrice } from '../lib/config';

const STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
const blankProduct = () => ({
  name: '', category: 'roasted', tagline: '', description: '', ingredients: [], badges: [], highlights: [],
  image: '', variants: [{ label: '100g', price: 0, stock: 100 }], featured: false, isActive: true,
});

// ---------- Login ----------
function Login({ onDone }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const { token } = await api.login(email, password);
      setToken(token);
      onDone();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-forest-dark p-4">
      <form onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-3xl bg-cream p-8 shadow-lift">
        <h1 className="text-2xl font-extrabold">Admin login</h1>
        <input className="input" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
        <input className="input" type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button className="btn-green w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <Link to="/" className="block text-center text-sm text-roast/70 hover:text-forest">← Back to shop</Link>
      </form>
    </div>
  );
}

// ---------- Product editor ----------
const csv = (arr) => (arr || []).join(', ');
const fromCsv = (s) => s.split(',').map((x) => x.trim()).filter(Boolean);

function ProductForm({ initial, onSaved, onCancel }) {
  const [p, setP] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));
  const setVariant = (i, k, v) =>
    setP((x) => ({ ...x, variants: x.variants.map((vr, n) => (n === i ? { ...vr, [k]: v } : vr)) }));

  const upload = async (file) => {
    if (!file) return;
    setUploading(true);
    setError('');
    try {
      const { url } = await api.uploadImage(file);
      set('image', url);
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(false);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = {
        ...p,
        variants: p.variants.map((v) => ({ ...v, price: Number(v.price), stock: Number(v.stock) })),
      };
      if (p._id) await api.updateProduct(p._id, payload);
      else await api.createProduct(payload);
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-4 rounded-3xl bg-white p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">{p._id ? 'Edit product' : 'New product'}</h3>
        <button type="button" onClick={onCancel} aria-label="Close" className="rounded-full p-1 hover:bg-roast/10"><X className="h-5 w-5" /></button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input className="input" required placeholder="Name" value={p.name} onChange={(e) => set('name', e.target.value)} />
        <select className="input" value={p.category} onChange={(e) => set('category', e.target.value)}>
          {CATEGORIES.filter((c) => c.id !== 'all').map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>
      <input className="input" placeholder="Short tagline" value={p.tagline} onChange={(e) => set('tagline', e.target.value)} />
      <textarea className="input min-h-20" placeholder="Description" value={p.description} onChange={(e) => set('description', e.target.value)} />
      <input className="input" placeholder="Ingredients (comma separated)" defaultValue={csv(p.ingredients)} onBlur={(e) => set('ingredients', fromCsv(e.target.value))} />
      <input className="input" placeholder="Badges, e.g. Oil-free, No added sugar" defaultValue={csv(p.badges)} onBlur={(e) => set('badges', fromCsv(e.target.value))} />
      <input className="input" placeholder="Nutritional highlights (comma separated)" defaultValue={csv(p.highlights)} onBlur={(e) => set('highlights', fromCsv(e.target.value))} />

      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-roast-light">Sizes, prices & stock (₹)</p>
        <div className="space-y-2">
          {p.variants.map((v, i) => (
            <div key={v._id || i} className="grid grid-cols-[1fr_6rem_6rem_auto] gap-2">
              <input className="input" placeholder="Label e.g. 100g" required value={v.label} onChange={(e) => setVariant(i, 'label', e.target.value)} />
              <input className="input" type="number" min="0" required placeholder="Price" value={v.price} onChange={(e) => setVariant(i, 'price', e.target.value)} />
              <input className="input" type="number" min="0" required placeholder="Stock" value={v.stock} onChange={(e) => setVariant(i, 'stock', e.target.value)} />
              <button type="button" disabled={p.variants.length === 1} aria-label="Remove size" onClick={() => set('variants', p.variants.filter((_, n) => n !== i))} className="rounded-xl px-2 text-red-600 disabled:opacity-30"><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => set('variants', [...p.variants, { label: '', price: 0, stock: 100 }])} className="mt-2 text-sm font-semibold text-forest hover:underline">+ Add size</button>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="h-20 w-20 overflow-hidden rounded-xl bg-cream-warm">
          {p.image && <img src={imageSrc(p.image)} alt="" className="h-full w-full object-cover" />}
        </div>
        <label className="btn-outline cursor-pointer !py-2 text-sm">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />} Upload image
          <input type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={(e) => upload(e.target.files[0])} />
        </label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={p.featured} onChange={(e) => set('featured', e.target.checked)} /> Featured</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={p.isActive} onChange={(e) => set('isActive', e.target.checked)} /> Visible in shop</label>
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button className="btn-green" disabled={saving}><Save className="h-4 w-4" /> {saving ? 'Saving…' : 'Save product'}</button>
    </form>
  );
}

// ---------- Dashboard ----------
function Dashboard({ onLogout }) {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [p, o, m] = await Promise.all([api.allProducts(), api.orders(), api.messages()]);
      setProducts(p);
      setOrders(o);
      setMessages(m);
    } catch (e) {
      if (e.status === 401) onLogout();
      else setError(e.message);
    }
  }, [onLogout]);

  useEffect(() => { load(); }, [load]);

  const remove = async (p) => {
    if (!confirm(`Delete "${p.name}"? This cannot be undone.`)) return;
    await api.deleteProduct(p._id);
    load();
  };

  const changeStatus = async (o, status) => {
    await api.setOrderStatus(o._id, status);
    setOrders((list) => list.map((x) => (x._id === o._id ? { ...x, status } : x)));
  };

  return (
    <div className="min-h-screen bg-cream-warm">
      <header className="bg-forest-dark text-cream">
        <div className="container-x flex h-16 items-center justify-between">
          <span className="font-display text-lg font-extrabold">Gut Health Foods · Admin</span>
          <div className="flex items-center gap-4 text-sm">
            <Link to="/" className="hover:text-gold">View shop</Link>
            <button onClick={onLogout} className="flex items-center gap-1 hover:text-gold"><LogOut className="h-4 w-4" /> Log out</button>
          </div>
        </div>
      </header>

      <div className="container-x py-8">
        <div className="mb-6 flex gap-2">
          {[['products', `Products (${products.length})`], ['orders', `Orders (${orders.length})`], ['messages', `Messages (${messages.filter((m) => !m.handled).length} new)`]].map(([id, label]) => (
            <button key={id} onClick={() => setTab(id)} className={`rounded-full px-5 py-2 font-display text-sm font-semibold ${tab === id ? 'bg-forest text-cream' : 'bg-white text-forest'}`}>{label}</button>
          ))}
        </div>
        {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        {tab === 'products' && (
          editing ? (
            <ProductForm initial={editing} onCancel={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />
          ) : (
            <>
              <button onClick={() => setEditing(blankProduct())} className="btn-gold mb-4 !py-2 text-sm"><Plus className="h-4 w-4" /> Add product</button>
              <div className="overflow-x-auto rounded-2xl bg-white shadow-soft">
                <table className="w-full text-left text-sm">
                  <thead className="bg-forest-50 text-xs uppercase tracking-wide text-forest">
                    <tr><th className="p-3">Product</th><th className="p-3">Sizes / price / stock</th><th className="p-3">Status</th><th className="p-3" /></tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p._id} className="border-t border-roast/10 align-top">
                        <td className="p-3 font-semibold">{p.name}</td>
                        <td className="p-3">{p.variants.map((v) => <div key={v._id}>{v.label}: {formatPrice(v.price)} · {v.stock} in stock</div>)}</td>
                        <td className="p-3">{p.isActive ? 'Visible' : 'Hidden'}</td>
                        <td className="space-x-3 whitespace-nowrap p-3">
                          <button onClick={() => setEditing(p)} className="font-semibold text-forest hover:underline">Edit</button>
                          <button onClick={() => remove(p)} className="font-semibold text-red-600 hover:underline">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )
        )}

        {tab === 'messages' && (
          <div className="space-y-3">
            {messages.length === 0 && <p className="text-roast/70">No messages yet.</p>}
            {messages.map((m) => (
              <div key={m._id} className={`rounded-2xl bg-white p-5 shadow-soft ${m.handled ? 'opacity-60' : ''}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display font-bold">{m.name} {m.topic === 'bulk' && <span className="chip ml-2">Bulk / corporate</span>}</p>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={m.handled} onChange={async (e) => { await api.setMessageHandled(m._id, e.target.checked); setMessages((l) => l.map((x) => (x._id === m._id ? { ...x, handled: e.target.checked } : x))); }} /> Handled</label>
                </div>
                <p className="mt-1 text-sm"><a className="text-forest hover:underline" href={`tel:${m.phone}`}>{m.phone}</a>{m.email && <> · {m.email}</>}{m.city && <> · {m.city}</>}</p>
                <p className="mt-2 whitespace-pre-wrap text-sm text-roast/90">{m.message}</p>
                <p className="mt-2 text-xs text-roast/50">{new Date(m.createdAt).toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'orders' && (
          <div className="space-y-3">
            {orders.length === 0 && <p className="flex items-center gap-2 text-roast/70"><Package className="h-5 w-5" /> No orders yet.</p>}
            {orders.map((o) => (
              <div key={o._id} className="rounded-2xl bg-white p-5 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-lg font-bold">{o.orderId}</p>
                    <p className="text-xs text-roast/60">{new Date(o.createdAt).toLocaleString('en-IN')} · {o.paymentMethod}</p>
                  </div>
                  <select value={o.status} onChange={(e) => changeStatus(o, e.target.value)} className="input !w-auto capitalize">
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="mt-3 grid gap-4 text-sm md:grid-cols-2">
                  <div>
                    <p className="font-semibold">{o.customer.name}</p>
                    <a className="text-forest hover:underline" href={`tel:${o.customer.phone}`}>{o.customer.phone}</a>
                    <p className="text-roast/80">{o.customer.address}{o.customer.city ? `, ${o.customer.city}` : ''} {o.customer.pincode}</p>
                  </div>
                  <ul>
                    {o.items.map((i, n) => <li key={n}>{i.name} ({i.variantLabel}) × {i.quantity} — {formatPrice(i.unitPrice * i.quantity)}</li>)}
                    <li className="mt-1 font-bold">Total: {formatPrice(o.total)}</li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState(null); // null = checking

  useEffect(() => {
    if (!getToken()) return setAuthed(false);
    api.me().then(() => setAuthed(true)).catch(() => { setToken(null); setAuthed(false); });
  }, []);

  const logout = useCallback(() => { setToken(null); setAuthed(false); }, []);

  if (authed === null) return <div className="grid min-h-screen place-items-center"><Loader2 className="h-8 w-8 animate-spin text-forest" /></div>;
  return authed ? <Dashboard onLogout={logout} /> : <Login onDone={() => setAuthed(true)} />;
}
