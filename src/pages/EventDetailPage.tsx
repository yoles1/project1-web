import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getEvent, rsvpToEvent } from '../api/client';
import { useGilioUser } from '../hooks/useGilioUser';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function EventDetailPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const { user, isLoggedIn } = useGilioUser();

  const [phone, setPhone] = useState(user?.phone ?? '');
  const [age,   setAge]   = useState(user?.age ? String(user.age) : '');

  const { data: event, isLoading, isError } = useQuery({
    queryKey: ['event', eventId],
    queryFn: () => getEvent(eventId!),
    enabled: !!eventId,
  });

  const rsvpMutation = useMutation({
    mutationFn: () => rsvpToEvent({
      eventId: eventId!,
      userPhone: phone || undefined,
      userAge: age ? parseInt(age) : undefined,
    }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['event', eventId] });
    },
  });

  if (isLoading) return <div className="page-container"><LoadingSpinner /></div>;
  if (isError || !event) return <div className="page-container"><ErrorMessage message="Event not found." /></div>;

  const date = new Date(event.date);
  const dateStr = date.toLocaleDateString('en-IL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div className="page-container">
      <div style={{ maxWidth: '640px', margin: '0 auto' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem', padding: 0, marginBottom: '1rem' }}>
          ← Back
        </button>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {event.isSinglesEvent && (
            <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'rgba(237,100,166,0.15)', color: '#ed64a6', fontWeight: 600 }}>Singles Event</span>
          )}
          {event.isPrivate && (
            <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'rgba(160,100,237,0.15)', color: '#9f7aea', fontWeight: 600 }}>Private — organiser approval required</span>
          )}
          <span style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'var(--bg-card)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
            Ages {event.ageMin}–{event.ageMax}
          </span>
        </div>

        <h1 style={{ margin: '0 0 0.5rem', fontSize: '1.8rem', fontWeight: 800 }}>{event.title}</h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>{event.description}</p>

        <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', border: '1px solid var(--border)' }}>
          <div>📅 {dateStr}</div>
          <div>📍 {event.address}</div>
          <div>👥 {event.rsvpCount}{event.maxParticipants > 0 ? `/${event.maxParticipants}` : ''} attending</div>
          <div>🎟 Organised by {event.creatorName}</div>
        </div>

        {event.contactInfo && (
          <div style={{ background: 'rgba(72,187,120,0.1)', borderRadius: '12px', padding: '1rem', marginBottom: '1.5rem' }}>
            <strong>Contact info:</strong> {event.contactInfo}
          </div>
        )}

        {isLoggedIn && event.status === 'active' && (
          <div style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border)' }}>
            <h3 style={{ margin: '0 0 1rem', fontSize: '1.1rem' }}>
              {event.isPrivate ? 'Apply for this event' : 'RSVP to this event'}
            </h3>
            {rsvpMutation.isSuccess ? (
              <div style={{ color: 'var(--primary)', fontWeight: 600 }}>
                {event.isPrivate ? 'Application sent! The organiser will review it.' : "You're in! Check contact info above."}
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                  {!user?.age && (
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Your age *</label>
                      <input type="number" min="18" max="120" value={age} onChange={e => setAge(e.target.value)}
                        placeholder="e.g. 35"
                        style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', fontSize: '1rem' }} />
                    </div>
                  )}
                  {!user?.phone && (
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem', color: 'var(--text-muted)' }}>Phone (optional)</label>
                      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                        placeholder="+972 50 000 0000"
                        style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg)', color: 'var(--text)', fontSize: '1rem' }} />
                    </div>
                  )}
                </div>
                {rsvpMutation.isError && <ErrorMessage message="Something went wrong. Please try again." />}
                <button
                  onClick={() => rsvpMutation.mutate()}
                  disabled={rsvpMutation.isPending || (!user?.age && !age)}
                  style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}
                >
                  {rsvpMutation.isPending ? 'Submitting…' : event.isPrivate ? 'Send Application' : 'Confirm RSVP'}
                </button>
              </>
            )}
          </div>
        )}

        {!isLoggedIn && event.status === 'active' && (
          <button onClick={() => navigate('/login')}
            style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 600, fontSize: '1rem', cursor: 'pointer' }}>
            Sign in to {event.isPrivate ? 'apply' : 'RSVP'}
          </button>
        )}

        {event.status !== 'active' && (
          <div style={{ textAlign: 'center', padding: '1rem', color: 'var(--text-muted)', fontWeight: 600 }}>
            This event is {event.status}.
          </div>
        )}
      </div>
    </div>
  );
}
