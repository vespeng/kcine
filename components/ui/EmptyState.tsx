import type { ComponentType } from 'react';

type EmptyStateSize = 'sm' | 'md' | 'lg';

const SIZE_CLASSES: Record<EmptyStateSize, { root: string; icon: number; title: string }> = {
  sm: { root: 'py-2', icon: 32, title: 'text-sm' },
  md: { root: 'py-12', icon: 40, title: 'text-md' },
  lg: { root: 'py-12', icon: 64, title: 'text-lg' },
};

interface EmptyStateProps {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  description?: string;
  size?: EmptyStateSize;
  className?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  size = 'md',
  className = '',
}: EmptyStateProps) {
  const config = SIZE_CLASSES[size];

  return (
    <div className={`flex flex-col items-center justify-center text-center ${config.root} ${className}`}>
      <Icon size={config.icon} className="text-text-secondary opacity-50 mb-4" />
      <p className={`${config.title} text-text-secondary`}>{title}</p>
      {description && <p className="text-sm text-text-secondary mt-2 opacity-70">{description}</p>}
    </div>
  );
}
