import { useCallback, useEffect, useState } from 'react';
import { api } from '../lib/api';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.products();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected products response from API. Check VITE_API_URL.');
      }
      setProducts(data);
    } catch (e) {
      setProducts([]);
      setError(e.message || 'Could not load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { products, loading, error, reload: load };
}
