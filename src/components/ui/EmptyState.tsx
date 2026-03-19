import React from 'react';

interface EmptyStateProps {
  emoji: string;
  title: string;
  message: string;
  action?: React.ReactNode;
}

export function EmptyState({ emoji, title, message, action }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3.5rem 2rem',
        textAlign: 'center',
        gap: '1rem',
      }}
    >
      <span style={{ fontSize: '3.5rem', lineHeight: 1 }}>{emoji}</span>
      <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--primary)' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', maxWidth: '380px', lineHeight: 1.6 }}>{message}</p>
      {action && <div style={{ marginTop: '0.5rem' }}>{action}</div>}
    </div>
  );
}
