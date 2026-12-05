import { Icons } from '@/components/ui/Icon';

interface OptionCardProps {
  label: string;
  description: string;
  selected: boolean;
  onClick: () => void;
}

export function OptionCard({ label, description, selected, onClick }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`group flex min-h-11 items-start justify-between gap-3 rounded-control border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${selected
        ? 'border-primary/40 bg-primary/10 ring-1 ring-primary/20'
        : 'border-border bg-surface hover:border-primary/25 hover:bg-primary/5'
        }`}
    >
      <span className="min-w-0">
        <span className={`block text-sm font-semibold ${selected ? 'text-primary' : 'text-text'}`}>
          {label}
        </span>
        <span className="mt-0.5 block text-xs leading-relaxed text-text-secondary">
          {description}
        </span>
      </span>
      <span
        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${selected
          ? 'border-primary bg-primary text-white'
          : 'border-border text-transparent'
          }`}
        aria-hidden="true"
      >
        <Icons.Check size={11} />
      </span>
    </button>
  );
}
