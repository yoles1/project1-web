interface ActivityLevelSelectorProps {
  value: string;
  onChange: (v: string) => void;
}

const LEVELS = [
  { value: 'low',    emoji: '🚶', label: 'Easy pace',  desc: 'Light activities, relaxed schedule' },
  { value: 'medium', emoji: '🚴', label: 'Moderate',   desc: 'Mix of active and relaxed time' },
  { value: 'high',   emoji: '🏃', label: 'Active',     desc: 'Regular exercise, energetic outings' },
];

export function ActivityLevelSelector({ value, onChange }: ActivityLevelSelectorProps) {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
      {LEVELS.map(level => {
        const isSelected = value === level.value;
        return (
          <button
            key={level.value}
            type="button"
            onClick={() => onChange(level.value)}
            style={{
              flex: '1 1 140px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '1rem 0.75rem',
              borderRadius: 'var(--radius)',
              border: `2px solid ${isSelected ? 'var(--accent)' : 'var(--border)'}`,
              background: isSelected ? '#fff8f3' : '#ffffff',
              cursor: 'pointer',
              transition: 'all 0.15s',
              minHeight: '100px',
            }}
          >
            <span style={{ fontSize: '2rem' }}>{level.emoji}</span>
            <span style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.95rem' }}>
              {level.label}
            </span>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.4 }}>
              {level.desc}
            </span>
          </button>
        );
      })}
    </div>
  );
}
