'use client';

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
}

export function Switch({
  checked,
  onChange,
  ariaLabel,
  className = '',
  disabled = false,
}: SwitchProps) {
  return (
    <label
      className={`inline-flex min-h-touch items-center cursor-pointer touch-manipulation shrink-0 ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={(e) => !disabled && onChange(e.target.checked)}
        aria-label={ariaLabel}
        disabled={disabled}
      />
      <span
        className="relative h-6 w-11 rounded-full bg-text/20 transition-colors duration-200 peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50 peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-on-image-strong after:shadow-card after:transition-transform after:duration-200 peer-checked:after:translate-x-5 active:after:scale-95"
      />
    </label>
  );
}
