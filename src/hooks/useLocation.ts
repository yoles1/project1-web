import { useState, useEffect } from 'react';
import { getBrowserLocation, coordsToRegion } from '../utils/geo';

interface UseLocationResult {
  region: string | null;
  loading: boolean;
  error: string | null;
}

export function useLocation(): UseLocationResult {
  const [region, setRegion] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getBrowserLocation()
      .then(coords => {
        setRegion(coordsToRegion(coords.latitude, coords.longitude));
        setLoading(false);
      })
      .catch(() => {
        setError('Location unavailable — showing Tel Aviv');
        setRegion('Tel Aviv');
        setLoading(false);
      });
  }, []);

  return { region, loading, error };
}
