import type { GilioEvent } from '../../api/types';

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

interface Props {
  event: GilioEvent;
  userLat?: number;
  userLng?: number;
  onRsvp?: () => void;
  showActions?: boolean;
  onEdit?: () => void;
  onCancel?: () => void;
}

export function EventCard({ event, userLat, userLng, onRsvp, showActions, onEdit, onCancel }: Props) {
  const dist = userLat && userLng ? haversineKm(userLat, userLng, event.lat, event.lng) : null;
  const date = new Date(event.date);
  const dateStr = date.toLocaleDateString('en-IL', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  return (
    <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
            {event.isSinglesEvent && (
              <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '20px', background: 'rgba(237,100,166,0.15)', color: '#ed64a6', fontWeight: 600 }}>
                💑 Singles
              </span>
            )}
            {event.isPrivate && (
              <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '20px', background: 'rgba(160,100,237,0.15)', color: '#9f7aea', fontWeight: 600 }}>
                🔒 Private
              </span>
            )}
            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '20px', background: 'var(--bg)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
              {event.ageMin}–{event.ageMax}
            </span>
          </div>

          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.25rem' }}>{event.title}</h3>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem', lineHeight: 1.5 }}>{event.description.slice(0, 120)}{event.description.length > 120 ? '…' : ''}</p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <span>📅 {dateStr}</span>
            <span>📍 {event.address}{dist !== null ? ` · ${dist.toFixed(1)} km` : ''}</span>
            <span>👥 {event.rsvpCount}{event.maxParticipants > 0 ? `/${event.maxParticipants}` : ''}</span>
          </div>

          {event.contactInfo && (
            <div style={{ marginTop: '0.75rem', padding: '0.75rem', background: 'rgba(72,187,120,0.1)', borderRadius: '8px', fontSize: '0.9rem' }}>
              📬 <strong>Contact:</strong> {event.contactInfo}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: '100px' }}>
          {onRsvp && event.status === 'active' && (
            <button onClick={onRsvp} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', whiteSpace: 'nowrap' }}>
              {event.isPrivate ? 'Apply' : 'RSVP'}
            </button>
          )}
          {event.status === 'full' && <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textAlign: 'center' }}>Full</span>}
          {showActions && (
            <>
              {onEdit && <button onClick={onEdit} style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'none', color: 'var(--text)', cursor: 'pointer', fontSize: '0.85rem' }}>Edit</button>}
              {onCancel && <button onClick={onCancel} style={{ padding: '0.5rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'none', color: 'var(--danger, #e53e3e)', cursor: 'pointer', fontSize: '0.85rem' }}>Cancel</button>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
