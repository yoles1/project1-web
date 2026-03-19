import React from 'react';

interface BadgeProps {
  color?: 'blue' | 'green' | 'orange' | 'gray';
  children: React.ReactNode;
}

const COLOR_STYLES: Record<string, React.CSSProperties> = {
  blue:   { background: '#e8f0fd', color: '#1a4fa3', borderColor: '#c0d4f8' },
  green:  { background: '#e8f7ef', color: '#1a7a42', borderColor: '#b0dfc4' },
  orange: { background: '#fff3e8', color: '#a05a10', borderColor: '#f5c89a' },
  gray:   { background: '#f0f0ec', color: '#555566', borderColor: '#d8d8d0' },
};

export function Badge({ color = 'gray', children }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.2rem 0.65rem',
        borderRadius: '999px',
        fontSize: '0.78rem',
        fontWeight: 600,
        border: '1px solid',
        ...COLOR_STYLES[color],
      }}
    >
      {children}
    </span>
  );
}
