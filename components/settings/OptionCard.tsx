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
      className={`min-h-touch px-3 py-2 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${selected
        ? 'bg-primary border-primary text-white shadow-primary-glow'
        : 'bg-surface border-border text-text hover:bg-primary/10'
        }`}
    >
      <span className="block text-sm font-medium">{label}</span>
      <span className={`block text-xs mt-0.5 opacity-80 ${selected ? 'text-white' : 'text-text-secondary'}`}>
        {description}
      </span>
    </button>
  );
}
