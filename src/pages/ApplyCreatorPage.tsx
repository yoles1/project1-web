import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { applyCreator } from '../api/client';
import { useGilioUser } from '../hooks/useGilioUser';
import { ErrorMessage } from '../components/ui/ErrorMessage';

export function ApplyCreatorPage() {
  const navigate = useNavigate();
  const { user } = useGilioUser();
  const [description, setDescription] = useState('');

  const mutation = useMutation({
    mutationFn: () => applyCreator({ description }),
    onSuccess: () => navigate('/'),
  });

  if (user?.creatorStatus === 'pending') {
    return (
      <div className="page-container" style={{ maxWidth: '560px', margin: '0 auto', textAlign: 'center', paddingTop: '4rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
        <h2>Application under review</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Your creator application is being reviewed. We'll notify you once a decision is made.
        </p>
        <button onClick={() => navigate('/')} style={{ marginTop: '1.5rem', padding: '0.75rem 2rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
          Back to Browse
        </button>
      </div>
    );
  }

  if (user?.creatorStatus === 'rejected') {
    return (
      <div className="page-container" style={{ maxWidth: '560px', margin: '0 auto', textAlign: 'center', paddingTop: '4rem' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❌</div>
        <h2>Application not approved</h2>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>
          Your previous application was not approved. You can reapply with more details about the events you plan to organise.
        </p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div style={{ maxWidth: '560px', margin: '0 auto' }}>
        <h1 className="page-title">Apply to Become a Creator</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
          Creators can publish events on Gilio. Tell us about yourself and the kinds of events you'd like to organise.
        </p>

        {mutation.isSuccess ? (
          <div style={{ textAlign: 'center', paddingTop: '2rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✅</div>
            <h2>Application submitted!</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>We'll review it and get back to you soon.</p>
            <button onClick={() => navigate('/')} style={{ padding: '0.75rem 2rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
              Back to Browse
            </button>
          </div>
        ) : (
          <>
            {mutation.isError && (
              <div style={{ marginBottom: '1rem' }}>
                <ErrorMessage message={
                  (mutation.error as any)?.response?.data?.errors
                    ? Object.values((mutation.error as any).response.data.errors).flat().join(' ')
                    : (mutation.error as any)?.response?.data?.title ?? 'Something went wrong. Please try again.'
                } />
              </div>
            )}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', marginBottom: '0.3rem', fontWeight: 500 }}>
                Tell us about your events *
              </label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                rows={6}
                placeholder="What kind of events do you plan to organise? Where? For whom? What's your experience?"
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text)', fontSize: '1rem', resize: 'vertical' }}
              />
              <div style={{ fontSize: '0.8rem', color: description.trim().length < 20 ? '#e53e3e' : 'var(--text-muted)', marginTop: '0.25rem', textAlign: 'right' }}>
                {description.trim().length}/500{description.trim().length < 20 ? ' — min 20 characters' : ''}
              </div>
            </div>
            <button
              onClick={() => mutation.mutate()}
              disabled={description.trim().length < 20 || mutation.isPending}
              style={{ width: '100%', padding: '0.875rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer' }}
            >
              {mutation.isPending ? 'Submitting…' : 'Submit Application →'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
