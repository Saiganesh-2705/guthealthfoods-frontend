import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';
import { CATALOG_FALLBACK } from '../data/catalogFallback';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.products();
      if (!Array.isArray(data) || data.length === 0) {
        setProducts(CATALOG_FALLBACK);
      } else {
        setProducts(data);
      }
    } catch {
      // Fall back cleanly to the built-in seed catalog when the API isn't configured yet
      // (so the storefront still renders standing pouches, cart, and WhatsApp ordering).
      setProducts(CATALOG_FALLBACK);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { products, loading, error, reload: load };
}
