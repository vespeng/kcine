import React, { forwardRef } from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  /** md 为页面主操作；sm 用于页头与卡片操作；xs 用于密集设置项 */
  size?: 'md' | 'sm' | 'xs';
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  ...props
}, ref) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation cursor-pointer";

  const sizes = {
    md: 'min-h-11 px-5 py-2.5 text-sm rounded-control',
    sm: 'min-h-9 px-3.5 py-1.5 text-sm rounded-control',
    xs: 'min-h-8 px-3 py-1 text-xs rounded-control',
  };

  const variants = {
    primary: `
      bg-primary
      text-white
      border-none
      shadow-card
      hover:brightness-110
      hover:shadow-overlay
      active:scale-98
      active:brightness-95
    `,
    secondary: `
      bg-surface
      backdrop-blur-glass backdrop-saturate-glass
      border
      border-border
      text-text
      shadow-card
      hover:border-primary/30
      hover:shadow-overlay
      active:scale-98
    `,
    ghost: `
      bg-transparent
      text-text
      hover:bg-border
      active:scale-98
    `,
    danger: `
      bg-danger/10
      border
      border-danger/20
      text-danger
      hover:bg-danger/15
      active:scale-98
    `,
  };

  return (
    <button
      ref={ref}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
});

Button.displayName = 'Button';
