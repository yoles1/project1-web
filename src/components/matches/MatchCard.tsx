import type { ScoredMatch } from '../../api/types';
import { CompatibilityBar } from './CompatibilityBar';
import { Badge } from '../ui/Badge';

interface MatchCardProps {
  match: ScoredMatch;
  onClick: () => void;
}

const BADGE_COLORS: Array<'blue' | 'green' | 'orange'> = ['blue', 'green', 'orange'];

export function MatchCard({ match, onClick }: MatchCardProps) {
  return (
    <div
      className="card card-hover"
      onClick={onClick}
      style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.15rem' }}>
            {match.displayName}
          </h3>
          <div style={{ display: 'flex', gap: '0.75rem', color: 'var(--text-muted)', fontSize: '0.88rem', flexWrap: 'wrap' }}>
            <span>🎂 {match.age}</span>
            <span>📍 {match.region}</span>
            {match.distanceKm > 0 && (
              <span>🚗 {Math.round(match.distanceKm)} km away</span>
            )}
          </div>
        </div>
      </div>

      <CompatibilityBar score={match.compatibilityScore} confidence={match.confidence} />

      {match.headline && (
        <p style={{ fontStyle: 'italic', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
          "{match.headline}"
        </p>
      )}

      {match.sharedThemes.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
          {match.sharedThemes.slice(0, 3).map((theme, i) => (
            <Badge key={theme} color={BADGE_COLORS[i % BADGE_COLORS.length]}>
              {theme}
            </Badge>
          ))}
        </div>
      )}

      {match.activitySuggestion && (
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
          🎯 {match.activitySuggestion.length > 80
            ? match.activitySuggestion.slice(0, 80) + '…'
            : match.activitySuggestion}
        </p>
      )}

      <div style={{ textAlign: 'right' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>
          View details →
        </span>
      </div>
    </div>
  );
}
