import { useState, useEffect } from 'react';

/**
 * Custom hook for API data fetching with loading and error states
 * @param {Function} fetchFn - API fetch function
 * @param {*} defaultValue - Default value while loading
 * @param {Array} deps - Dependencies array
 */
export default function useApi(fetchFn, defaultValue = null, deps = []) {
  const [data, setData] = useState(defaultValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        setLoading(true);
        const result = await fetchFn();
        if (!cancelled) setData(result);
      } catch (err) {
        if (!cancelled) setError(err);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => { cancelled = true; };
  // Dependency list is provided by the caller so this generic hook can be reused.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error, setData };
}
