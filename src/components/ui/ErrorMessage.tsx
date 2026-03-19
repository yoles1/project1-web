interface ErrorMessageProps {
  message: string;
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div
      style={{
        background: '#fdf0ef',
        border: '1px solid var(--error)',
        color: 'var(--error)',
        borderRadius: 'var(--radius)',
        padding: '1rem 1.25rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
      }}
    >
      <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>⚠️</span>
      <span>{message}</span>
    </div>
  );
}
