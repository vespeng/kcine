import type { ComponentType, ReactNode } from 'react';

interface SettingsFieldProps {
  icon: ComponentType<{ size?: number; className?: string }>;
  title: string;
  description?: string;
  action?: ReactNode;
  children?: ReactNode;
}

export function SettingsField({
  icon: Icon,
  title,
  description,
  action,
  children,
}: SettingsFieldProps) {
  return (
    <section className="space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <Icon size={16} />
          </span>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-text">{title}</h3>
            {description && (
              <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                {description}
              </p>
            )}
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
