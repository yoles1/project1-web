interface ActivityFiltersProps {
  value: string;
  onChange: (v: string) => void;
}

const FILTERS = [
  { value: '',       label: 'All' },
  { value: 'low',    label: '🚶 Easy pace' },
  { value: 'medium', label: '🚴 Moderate' },
  { value: 'high',   label: '🏃 Active' },
];

export function ActivityFilters({ value, onChange }: ActivityFiltersProps) {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
      {FILTERS.map(filter => (
        <button
          key={filter.value}
          type="button"
          className={`filter-btn ${value === filter.value ? 'active' : ''}`}
          onClick={() => onChange(filter.value)}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
