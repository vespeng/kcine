import { Icons } from './Icon';

interface ToastProps {
  message: string;
  visible?: boolean;
  className?: string;
}

export function Toast({ message, visible = true, className = '' }: ToastProps) {
  if (!visible || !message) return null;

  return (
    <div className={`z-toast animate-slide-up ${className}`}>
      <div className="bg-panel/95 backdrop-blur-glass rounded-2xl border border-border shadow-overlay px-6 py-3 flex items-center gap-3 min-w-menu-lg">
        <Icons.Check size={18} className="text-success shrink-0" />
        <span className="text-white text-sm font-medium">{message}</span>
      </div>
    </div>
  );
}
