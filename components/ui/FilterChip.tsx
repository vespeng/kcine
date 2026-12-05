'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface FilterChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function FilterChip({
  active = false,
  size = 'md',
  children,
  className = '',
  ...props
}: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`${size === 'sm' ? 'min-h-8 px-3 py-1' : 'min-h-10 px-4 py-2'} rounded-control text-xs font-medium transition-all touch-manipulation cursor-pointer select-none whitespace-nowrap ${
        active
          ? 'bg-primary text-white'
          : 'bg-surface border border-border text-text hover:bg-primary/10'
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
