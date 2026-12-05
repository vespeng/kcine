interface SettingsSectionProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    headerAction?: React.ReactNode;
}

export function SettingsSection({
    title,
    description,
    children,
    headerAction,
}: SettingsSectionProps) {
    return (
        <section className="overflow-hidden rounded-container border border-border bg-surface shadow-card">
            <div className="flex flex-wrap items-start justify-between gap-3 px-5 pb-3 pt-5">
                <div className="min-w-0">
                    <h2 className="text-base font-semibold text-text">{title}</h2>
                    {description && (
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                            {description}
                        </p>
                    )}
                </div>
                {headerAction && <div className="flex flex-wrap gap-2">{headerAction}</div>}
            </div>
            <div className="px-5 pb-5">{children}</div>
        </section>
    );
}
