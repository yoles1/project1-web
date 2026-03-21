import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMyEvents, cancelEvent } from '../api/client';
import { EventCard } from '../components/events/EventCard';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function MyEventsPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['my-events'],
    queryFn: getMyEvents,
  });

  const cancelMutation = useMutation({
    mutationFn: cancelEvent,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['my-events'] }),
  });

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 className="page-title" style={{ margin: 0 }}>My Events</h1>
        <button onClick={() => navigate('/events/create')}
          style={{ padding: '0.6rem 1.25rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
          + Create Event
        </button>
      </div>
      {isLoading && <LoadingSpinner />}
      {isError && <ErrorMessage message="Could not load your events." />}
      {data && data.events.length === 0 && <EmptyState emoji="🗓" title="No events yet" message="Create your first event to get started." />}
      {data && data.events.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {data.events.map(event => (
            <div key={event.eventId}>
              <EventCard
                event={event}
                showActions
                onEdit={() => navigate(`/events/${event.eventId}/edit`)}
                onCancel={() => {
                  if (window.confirm('Cancel this event?')) cancelMutation.mutate(event.eventId);
                }}
              />
              {event.isPrivate && (
                <div style={{ marginTop: '0.5rem', textAlign: 'right' }}>
                  <button onClick={() => navigate(`/events/${event.eventId}/applicants`)}
                    style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '6px', padding: '0.35rem 0.75rem', fontSize: '0.85rem', cursor: 'pointer', color: 'var(--text)' }}>
                    View applicants →
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
