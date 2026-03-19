import { useState } from 'react';

const PRESET_INTERESTS = [
  'chess', 'hiking', 'classical music', 'photography', 'history',
  'yoga', 'cooking', 'art galleries', 'book clubs', 'sailing',
  'birdwatching', 'gardening', 'wine tasting', 'pottery', 'jazz music',
  'theatre', 'running', 'cycling', 'travel', 'walking',
  'nature', 'meditation', 'painting', 'poetry',
];

interface InterestPickerProps {
  value: string[];
  onChange: (v: string[]) => void;
}

export function InterestPicker({ value, onChange }: InterestPickerProps) {
  const [customInput, setCustomInput] = useState('');

  const toggle = (interest: string) => {
    if (value.includes(interest)) {
      onChange(value.filter(i => i !== interest));
    } else {
      onChange([...value, interest]);
    }
  };

  const addCustom = () => {
    const trimmed = customInput.trim().toLowerCase();
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setCustomInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addCustom();
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
        {PRESET_INTERESTS.map(interest => (
          <button
            key={interest}
            type="button"
            className={`chip ${value.includes(interest) ? 'selected' : ''}`}
            onClick={() => toggle(interest)}
          >
            {interest}
          </button>
        ))}
        {/* Show custom interests not in presets */}
        {value.filter(i => !PRESET_INTERESTS.includes(i)).map(interest => (
          <button
            key={interest}
            type="button"
            className="chip selected"
            onClick={() => toggle(interest)}
          >
            {interest} ×
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input
          type="text"
          className="form-input"
          placeholder="Add a custom interest…"
          value={customInput}
          onChange={e => setCustomInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ flex: 1 }}
        />
        <button
          type="button"
          onClick={addCustom}
          style={{
            padding: '0.6rem 1rem',
            background: 'var(--primary)',
            color: '#fff',
            border: 'none',
            borderRadius: '8px',
            fontWeight: 600,
            minHeight: '48px',
            minWidth: '80px',
          }}
        >
          Add
        </button>
      </div>
      {value.length > 0 && (
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
          {value.length} interest{value.length !== 1 ? 's' : ''} selected
        </p>
      )}
    </div>
  );
}
