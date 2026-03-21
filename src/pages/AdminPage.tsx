import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getPendingCreators, approveCreator, rejectCreator, setUserRole } from '../api/client';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { EmptyState } from '../components/ui/EmptyState';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function AdminPage() {
  const qc = useQueryClient();

  const { data: pending, isLoading, isError } = useQuery({
    queryKey: ['pending-creators'],
    queryFn: getPendingCreators,
  });

  const approveMutation = useMutation({
    mutationFn: approveCreator,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pending-creators'] }),
  });

  const rejectMutation = useMutation({
    mutationFn: rejectCreator,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pending-creators'] }),
  });

  const promoteMutation = useMutation({
    mutationFn: (userId: string) => setUserRole(userId, 'admin'),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['pending-creators'] }),
  });

  return (
    <div className="page-container">
      <h1 className="page-title">Admin Panel</h1>
      <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-muted)' }}>
        Pending Creator Applications
      </h2>

      {isLoading && <LoadingSpinner />}
      {isError && <ErrorMessage message="Could not load applications." />}
      {pending && pending.length === 0 && <EmptyState emoji="✅" title="No pending applications" message="All caught up!" />}

      {pending && pending.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {pending.map(user => (
            <div key={user.userId} style={{ background: 'var(--bg-card)', borderRadius: '12px', padding: '1.25rem', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{user.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{user.email}</div>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => approveMutation.mutate(user.userId)}
                    disabled={approveMutation.isPending}
                    style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', background: 'var(--primary)', color: '#fff', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                    Approve Creator
                  </button>
                  <button
                    onClick={() => rejectMutation.mutate(user.userId)}
                    disabled={rejectMutation.isPending}
                    style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', background: 'none', color: '#e53e3e', border: '1px solid #e53e3e', cursor: 'pointer', fontSize: '0.85rem' }}>
                    Reject
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Promote ${user.name} to admin?`)) promoteMutation.mutate(user.userId);
                    }}
                    disabled={promoteMutation.isPending}
                    style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', background: 'none', color: 'var(--text-muted)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: '0.85rem' }}>
                    Make Admin
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
