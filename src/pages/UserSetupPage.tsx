import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { updateMe } from '../api/client';

export function UserSetupPage() {
  const navigate = useNavigate();
  const [age, setAge]     = useState('');
  const [phone, setPhone] = useState('');

  const mutation = useMutation({
    mutationFn: () => updateMe({ age: parseInt(age), phone: phone || undefined }),
    onSuccess: () => navigate('/', { replace: true }),
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>
        <h1 style={{ marginBottom: '0.5rem' }}>Almost there</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
          A few quick details so event organisers know who's joining.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Age *</label>
            <input
              type="number" min="18" max="120" value={age}
              onChange={e => setAge(e.target.value)}
              placeholder="Your age"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text)', fontSize: '1rem' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Phone (optional)</label>
            <input
              type="tel" value={phone} onChange={e => setPhone(e.target.value)}
              placeholder="+972 50 000 0000"
              style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border)', background: 'var(--bg-card)', color: 'var(--text)', fontSize: '1rem' }}
            />
          </div>
          <button
            onClick={() => mutation.mutate()}
            disabled={!age || mutation.isPending}
            style={{ padding: '0.875rem', borderRadius: '8px', background: 'var(--primary)', color: '#fff', border: 'none', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', marginTop: '0.5rem' }}
          >
            {mutation.isPending ? 'Saving…' : 'Continue →'}
          </button>
          {mutation.isError && <p style={{ color: 'var(--danger, #e53e3e)', fontSize: '0.9rem' }}>Something went wrong. Please try again.</p>}
        </div>
      </div>
    </div>
  );
}
