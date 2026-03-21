import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { browseEvents } from '../api/client';
import type { GilioEvent, BrowseEventsParams } from '../api/types';
import { getBrowserLocation, coordsToRegion } from '../utils/geo';
import { isTokenValid } from '../utils/storage';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { EventCard } from '../components/events/EventCard';

const ISRAELI_CITIES = [
  { name: 'Tel Aviv', lat: 32.0853, lng: 34.7818 },
  { name: 'Jerusalem', lat: 31.7683, lng: 35.2137 },
  { name: 'Haifa', lat: 32.7940, lng: 34.9896 },
  { name: 'Beer Sheva', lat: 31.2518, lng: 34.7915 },
  { name: 'Netanya', lat: 32.3215, lng: 34.8532 },
  { name: 'Rishon LeZion', lat: 31.9730, lng: 34.7925 },
];

export function BrowsePage() {
  const navigate = useNavigate();
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationError, setLocationError] = useState(false);
  const [distanceKm, setDistanceKm] = useState(25);
  const [ageMin, setAgeMin] = useState(18);
  const [ageMax, setAgeMax] = useState(99);
  const [singlesOnly, setSinglesOnly] = useState(false);

  useEffect(() => {
    getBrowserLocation()
      .then(coords => setLocation({ lat: coords.latitude, lng: coords.longitude }))
      .catch(() => setLocationError(true));
  }, []);

  const params: BrowseEventsParams = {
    ...(location ?? {}),
    distanceKm: location ? distanceKm : undefined,
    ageMin,
    ageMax,
    isSinglesEvent: singlesOnly || undefined,
    region: !location ? coordsToRegion(32.0853, 34.7818) : undefined,
    limit: 40,
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ['events', params],
    queryFn: () => browseEvents(params),
    enabled: !!location || locationError,
  });

  function handleRsvp(event: GilioEvent) {
    if (!isTokenValid()) {
      navigate('/login');
    } else {
      navigate(`/events/${event.eventId}`);
    }
  }

  return (
    <div className="page-container">
      {/* Filters */}
      <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-end' }}>
        {locationError && (
          <div style={{ width: '100%' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>City</label>
            <select
              onChange={e => {
                const city = ISRAELI_CITIES.find(c => c.name === e.target.value);
                if (city) setLocation({ lat: city.lat, lng: city.lng });
              }}
              style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
            >
              {ISRAELI_CITIES.map(c => <option key={c.name}>{c.name}</option>)}
            </select>
          </div>
        )}

        {location && (
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Distance: {distanceKm} km</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {[5, 10, 25, 50].map(d => (
                <button
                  key={d}
                  onClick={() => setDistanceKm(d)}
                  style={{
                    padding: '0.35rem 0.75rem', borderRadius: '20px', border: '1px solid var(--border)',
                    background: distanceKm === d ? 'var(--primary)' : 'var(--bg)',
                    color: distanceKm === d ? '#fff' : 'var(--text)',
                    cursor: 'pointer', fontSize: '0.85rem',
                  }}
                >
                  {d}km
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Age range</label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="number" min="18" max="99" value={ageMin} onChange={e => setAgeMin(+e.target.value)}
              style={{ width: '60px', padding: '0.4rem', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', textAlign: 'center' }} />
            <span style={{ color: 'var(--text-muted)' }}>–</span>
            <input type="number" min="18" max="120" value={ageMax} onChange={e => setAgeMax(+e.target.value)}
              style={{ width: '60px', padding: '0.4rem', borderRadius: '6px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', textAlign: 'center' }} />
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', userSelect: 'none' }}>
          <input type="checkbox" checked={singlesOnly} onChange={e => setSinglesOnly(e.target.checked)}
            style={{ width: '16px', height: '16px' }} />
          <span style={{ fontSize: '0.9rem' }}>Singles events only 💑</span>
        </label>
      </div>

      {/* Location detecting */}
      {!location && !locationError && (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
          <LoadingSpinner />
          <p style={{ marginTop: '1rem' }}>Detecting your location…</p>
        </div>
      )}

      {isLoading && <LoadingSpinner />}
      {isError && <ErrorMessage message="Could not load events. Please try again." />}

      {data && data.events.length === 0 && (
        <EmptyState emoji="🗓" title="No events found" message="Try expanding your distance or adjusting your filters." />
      )}

      {data && data.events.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {data.events.map(event => (
            <EventCard
              key={event.eventId}
              event={event}
              userLat={location?.lat}
              userLng={location?.lng}
              onRsvp={() => handleRsvp(event)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
