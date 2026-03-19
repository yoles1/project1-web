interface CompatibilityBarProps {
  score: number;    // 0-1
  confidence: number; // 0-1
}

function getBarColor(pct: number): string {
  if (pct >= 75) return '#2d9c5f';
  if (pct >= 50) return '#d4912a';
  return '#9999aa';
}

export function CompatibilityBar({ score, confidence }: CompatibilityBarProps) {
  const pct = Math.round(score * 100);
  const color = getBarColor(pct);
  const confLabel = confidence >= 0.8 ? 'High confidence' : confidence >= 0.5 ? 'Medium confidence' : 'Low confidence';

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.4rem' }}>
        <span style={{ fontSize: '2rem', fontWeight: 800, color }}>
          {pct}%
        </span>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          {confLabel}
        </span>
      </div>
      <div className="compat-track">
        <div
          className="compat-fill"
          style={{
            width: `${pct}%`,
            background: color,
          }}
        />
      </div>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
        Compatibility score
      </p>
    </div>
  );
}
