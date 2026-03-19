import { useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { CompatibilityBar } from '../components/matches/CompatibilityBar';
import { FeedbackForm } from '../components/matches/FeedbackForm';
import { Badge } from '../components/ui/Badge';
import type { ScoredMatch } from '../api/types';

const LAST_MATCH_KEY = 'agelink_last_match_id';

const BADGE_COLORS: Array<'blue' | 'green' | 'orange' | 'gray'> = ['blue', 'green', 'orange', 'gray', 'blue'];

export function MatchDetailPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userId: _userId } = useCurrentUser();

  const match = location.state as ScoredMatch | null;

  useEffect(() => {
    if (!match) {
      navigate('/matches');
    }
  }, [match, navigate]);

  if (!match) return null;

  const lastMatchId = localStorage.getItem(LAST_MATCH_KEY) ?? '';

  return (
    <div className="page-container">
      <button
        type="button"
        onClick={() => navigate('/matches')}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: 'pointer',
          marginBottom: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.95rem',
          padding: 0,
          minHeight: '48px',
        }}
      >
        ← Back to Matches
      </button>

      {/* Header */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
          <div>
            <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.4rem' }}>
              {match.displayName}
            </h1>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.95rem' }}>
              <span>🎂 Age {match.age}</span>
              <span>📍 {match.region}</span>
              {match.distanceKm > 0 && (
                <span
                  style={{
                    background: 'var(--bg)',
                    padding: '0.15rem 0.6rem',
                    borderRadius: '999px',
                    fontSize: '0.85rem',
                    border: '1px solid var(--border)',
                  }}
                >
                  🚗 {Math.round(match.distanceKm)} km away
                </span>
              )}
              <span style={{ textTransform: 'capitalize' }}>🏃 {match.activityLevel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Compatibility */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <h2 className="section-title">Compatibility Score</h2>
        <CompatibilityBar score={match.compatibilityScore} confidence={match.confidence} />
      </div>

      {/* Headline */}
      {match.headline && (
        <div
          style={{
            background: '#fff8f3',
            border: '1px solid var(--accent)',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            marginBottom: '1.25rem',
          }}
        >
          <p
            style={{
              fontStyle: 'italic',
              fontSize: '1.15rem',
              color: 'var(--primary)',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            "{match.headline}"
          </p>
        </div>
      )}

      {/* Shared Themes */}
      {match.sharedThemes.length > 0 && (
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">What You Have in Common</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {match.sharedThemes.map((theme, i) => (
              <Badge key={theme} color={BADGE_COLORS[i % BADGE_COLORS.length]}>
                {theme}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Life Stage Note */}
      {match.lifeStageNote && (
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">Life Stage</h2>
          <p style={{ color: 'var(--text)', lineHeight: 1.7 }}>
            💡 {match.lifeStageNote}
          </p>
        </div>
      )}

      {/* Activity Suggestion */}
      {match.activitySuggestion && (
        <div
          style={{
            background: 'var(--primary)',
            color: '#ffffff',
            borderRadius: 'var(--radius)',
            padding: '1.5rem',
            marginBottom: '1.25rem',
          }}
        >
          <h2 style={{ color: '#ffffff', fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.75rem' }}>
            🎯 Activity Suggestion
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, marginBottom: '1rem' }}>
            {match.activitySuggestion}
          </p>
          <Link
            to="/activities"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'var(--accent)',
              color: 'var(--primary)',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Browse Activities →
          </Link>
        </div>
      )}

      {/* Conversation Starters */}
      {match.conversationStarters.length > 0 && (
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="section-title">Conversation Starters</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
            Use these to break the ice naturally:
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {match.conversationStarters.map((starter, i) => (
              <div
                key={i}
                className="card"
                style={{
                  background: 'var(--bg)',
                  boxShadow: 'none',
                  border: '1px solid var(--border)',
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  gap: '0.75rem',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    background: 'var(--primary)',
                    color: '#ffffff',
                    borderRadius: '50%',
                    width: '28px',
                    height: '28px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    flexShrink: 0,
                  }}
                >
                  {i + 1}
                </span>
                <p style={{ margin: 0, lineHeight: 1.6 }}>{starter}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Feedback */}
      <hr className="divider" />
      <h2 className="section-title">How Was This Match?</h2>
      <FeedbackForm
        matchId={lastMatchId}
        ratedUserId={match.userId}
      />
    </div>
  );
}
