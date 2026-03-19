import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { nlQuery } from '../api/client';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { Button } from '../components/ui/Button';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { EmptyState } from '../components/ui/EmptyState';

const EXAMPLE_QUERIES = [
  'Find women aged 55-65 near Haifa who like sailing and classical music',
  'Who in Tel Aviv enjoys hiking and is at a moderate activity level?',
  'Show me men over 60 in the Northern District who love gardening and cooking',
  'Find active people interested in theatre and jazz music near me',
];

export function SearchPage() {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const { userId } = useCurrentUser();

  const mutation = useMutation({
    mutationFn: () =>
      nlQuery({
        text: query,
        userId: userId ?? undefined,
      }),
    onSuccess: () => {
      setHasSearched(true);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      mutation.mutate();
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const result: any = mutation.data;

  const renderResult = () => {
    if (!result) return null;

    // If result has a string answer field
    if (typeof result === 'string') {
      return (
        <div
          style={{
            background: '#ffffff',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            lineHeight: 1.8,
            whiteSpace: 'pre-wrap',
            fontSize: '1rem',
          }}
        >
          {result}
        </div>
      );
    }

    if (typeof result.answer === 'string') {
      return (
        <div
          style={{
            background: '#ffffff',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            boxShadow: 'var(--shadow)',
            lineHeight: 1.8,
            whiteSpace: 'pre-wrap',
          }}
        >
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.5rem' }}>🤖</span>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>AI Response</h3>
          </div>
          <p style={{ lineHeight: 1.8 }}>{result.answer}</p>
        </div>
      );
    }

    // If result has profiles array
    if (Array.isArray(result.profiles) && result.profiles.length > 0) {
      return (
        <div>
          <p className="muted" style={{ marginBottom: '1rem' }}>
            Found {result.profiles.length} profile{result.profiles.length !== 1 ? 's' : ''}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {result.profiles.map((profile: any, i: number) => (
              <div key={profile.userId ?? i} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                    {profile.displayName ?? 'Unknown'}
                  </h3>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    Age {profile.age} · {profile.region}
                  </span>
                </div>
                {profile.bio && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem', lineHeight: 1.5 }}>
                    {profile.bio}
                  </p>
                )}
                {profile.interests && profile.interests.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {profile.interests.slice(0, 6).map((interest: string) => (
                      <span key={interest} className="tag">{interest}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Array of results directly
    if (Array.isArray(result) && result.length > 0) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {result.map((item: any, i: number) => (
            <div key={i} className="card">
              <pre style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem', fontFamily: 'inherit' }}>
                {JSON.stringify(item, null, 2)}
              </pre>
            </div>
          ))}
        </div>
      );
    }

    // Generic fallback — render as formatted JSON
    return (
      <div className="card">
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem', alignItems: 'center' }}>
          <span style={{ fontSize: '1.5rem' }}>🤖</span>
          <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Result</h3>
        </div>
        <pre
          style={{
            whiteSpace: 'pre-wrap',
            fontSize: '0.85rem',
            fontFamily: 'monospace',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
          }}
        >
          {JSON.stringify(result, null, 2)}
        </pre>
      </div>
    );
  };

  return (
    <div className="page-container">
      <h1 className="page-title">🔍 Smart Search</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.6 }}>
        Describe who you're looking for in plain language. Our AI understands what you mean.
      </p>

      <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
        <div className="form-group">
          <label className="form-label">What are you looking for?</label>
          <textarea
            className="form-input"
            rows={4}
            placeholder="Find women aged 55-65 near Haifa who like sailing and classical music…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ resize: 'vertical', lineHeight: 1.6 }}
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={mutation.isPending}
          disabled={!query.trim()}
          style={{ width: '100%' }}
        >
          Search 🔍
        </Button>
      </form>

      {/* Example Queries */}
      {!hasSearched && (
        <div>
          <p style={{ fontWeight: 600, marginBottom: '0.75rem', color: 'var(--primary)' }}>
            Try one of these:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {EXAMPLE_QUERIES.map(q => (
              <button
                key={q}
                type="button"
                onClick={() => setQuery(q)}
                style={{
                  textAlign: 'left',
                  background: 'var(--white)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  padding: '0.75rem 1rem',
                  cursor: 'pointer',
                  color: 'var(--text)',
                  fontSize: '0.9rem',
                  lineHeight: 1.5,
                  minHeight: '48px',
                  transition: 'border-color 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
              >
                "{q}"
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {mutation.isPending && (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              border: '4px solid var(--border)',
              borderTopColor: 'var(--accent)',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              margin: '0 auto 1rem',
            }}
          />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <p>Searching…</p>
        </div>
      )}

      {mutation.isError && (
        <ErrorMessage message="Search failed. Please check that the Query Service is running." />
      )}

      {mutation.isSuccess && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Results</h2>
            <button
              type="button"
              onClick={() => { mutation.reset(); setHasSearched(false); setQuery(''); }}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '0.85rem',
                textDecoration: 'underline',
                padding: 0,
              }}
            >
              New search
            </button>
          </div>

          {result === null || result === undefined ? (
            <EmptyState
              emoji="🔍"
              title="No results found"
              message="Try rephrasing your query or using different search terms."
            />
          ) : (
            renderResult()
          )}
        </div>
      )}
    </div>
  );
}
