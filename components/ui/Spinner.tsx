const SIZE_CLASSES = {
  sm: 'w-4 h-4 border-2',
  md: 'w-5 h-5 border-2',
  lgSm: 'w-10 h-10 border-4',
  lg: 'w-12 h-12 border-4',
  xl: 'w-16 h-16 border-4',
} as const;

interface SpinnerProps {
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
  label?: string;
}

export function Spinner({ size = 'md', className = '', label }: SpinnerProps) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-label={label}
      className={`inline-block animate-spin rounded-full border-primary border-t-transparent ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
