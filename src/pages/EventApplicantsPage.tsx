import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getEventRsvps, updateRsvpStatus } from '../api/client';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { EmptyState } from '../components/ui/EmptyState';
import type { GilioRsvp } from '../api/types';

const STATUS_COLOR: Record<GilioRsvp['status'], string> = {
  pending:   'var(--text-muted)',
  approved:  'var(--primary)',
  rejected:  '#e53e3e',
  confirmed: 'var(--primary)',
};

export function EventApplicantsPage() {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data: rsvps, isLoading, isError } = useQuery({
    queryKey: ['event-rsvps', eventId],
    queryFn: () => getEventRsvps(eventId!),
    enabled: !!eventId,
  });

  const statusMutation = useMutation({
    mutationFn: ({ rsvpId, status }: { rsvpId: string; status: string }) =>
      updateRsvpStatus(eventId!, rsvpId, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['event-rsvps', eventId] }),
  });

  return (
    <div className="page-container">
      <button onClick={() => navigate('/my-events')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '0.9rem', padding: 0, marginBottom: '1rem' }}>
        ← My Events
      </button>
      <h1 className="page-title">Applicants</h1>
      {isLoading && <LoadingSpinner />}
      {isError && <ErrorMessage message="Could not load applicants." />}
      {rsvps && rsvps.length === 0 && <EmptyState emoji="👥" title="No applicants yet" message="Share your event to get applications." />}
      {rsvps && rsvps.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {rsvps.map(rsvp => (
            <div key={rsvp.rsvpId} style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{rsvp.userName}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <span>{rsvp.userEmail}</span>
                    {rsvp.userAge   && <span>Age {rsvp.userAge}</span>}
                    {rsvp.userPhone && <span>{rsvp.userPhone}</span>}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600, color: STATUS_COLOR[rsvp.status], textTransform: 'capitalize' }}>{rsvp.status}</span>
                  {rsvp.status === 'pending' && (
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button onClick={() => statusMutation.mutate({ rsvpId: rsvp.rsvpId, status: 'approved' })}
                        disabled={statusMutation.isPending}
                        style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', background: 'var(--primary)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                        Approve
                      </button>
                      <button onClick={() => statusMutation.mutate({ rsvpId: rsvp.rsvpId, status: 'rejected' })}
                        disabled={statusMutation.isPending}
                        style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', background: 'none', color: '#e53e3e', border: '1px solid #e53e3e', cursor: 'pointer', fontSize: '0.85rem' }}>
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
