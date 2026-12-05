import type { ReactNode } from 'react';

interface SettingsGroupProps {
  title: string;
  children: ReactNode;
}

export function SettingsGroup({ title, children }: SettingsGroupProps) {
  return (
    <section aria-label={title} className="space-y-4">
      <div className="flex items-center gap-3 px-1">
        <h2 className="shrink-0 text-xs font-semibold tracking-[0.12em] text-text-secondary">
          {title}
        </h2>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
