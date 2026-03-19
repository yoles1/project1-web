import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  style?: React.CSSProperties;
}

const BASE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  borderRadius: '8px',
  fontWeight: 600,
  cursor: 'pointer',
  transition: 'all 0.15s',
  border: '2px solid transparent',
  textDecoration: 'none',
};

const VARIANT_STYLES: Record<string, React.CSSProperties> = {
  primary: {
    background: 'var(--primary)',
    color: '#ffffff',
    borderColor: 'var(--primary)',
  },
  secondary: {
    background: '#ffffff',
    color: 'var(--primary)',
    borderColor: 'var(--primary)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--primary)',
    borderColor: 'transparent',
  },
};

const SIZE_STYLES: Record<string, React.CSSProperties> = {
  sm: { padding: '0.4rem 0.9rem', fontSize: '0.85rem', minHeight: '40px' },
  md: { padding: '0.6rem 1.4rem', fontSize: '1rem', minHeight: '48px' },
  lg: { padding: '0.85rem 2rem', fontSize: '1.1rem', minHeight: '56px' },
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  onClick,
  children,
  type = 'button',
  style,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      style={{
        ...BASE,
        ...VARIANT_STYLES[variant],
        ...SIZE_STYLES[size],
        opacity: isDisabled ? 0.6 : 1,
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        ...style,
      }}
    >
      {loading ? '⏳ Loading…' : children}
    </button>
  );
}
