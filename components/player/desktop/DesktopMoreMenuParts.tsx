import type { ComponentType } from 'react';
import type { AdFilterMode } from '@/lib/store/settings-store';

export const AD_FILTER_LABELS: Record<AdFilterMode, string> = {
  off: '关闭',
  keyword: '关键词',
  heuristic: '智能(Beta)',
  aggressive: '激进',
};

export const WEB_FULLSCREEN_SIZE_LABELS: Record<'full' | 'large' | 'focused', string> = {
  full: '铺满窗口',
  large: '大窗模式',
  focused: '聚焦影院',
};

export function MenuDivider() {
  return <div className="h-px bg-border my-1.5 sm:my-2" />;
}

interface MenuSwitchRowProps {
  icon: ComponentType<{ size?: number; className?: string }>;
  label: string;
  checked: boolean;
  isRotated: boolean;
  onChange: (checked: boolean) => void;
}

export function MenuSwitchRow({ icon: Icon, label, checked, isRotated, onChange }: MenuSwitchRowProps) {
  return (
    <div className={`${isRotated ? 'px-2 py-1.5' : 'px-3 py-2 sm:px-4 sm:py-2.5'} flex items-center justify-between gap-4`}>
      <div className={`flex items-center gap-2 text-text ${isRotated ? 'text-xs' : 'text-xs sm:text-sm'}`}>
        <Icon size={isRotated ? 14 : 16} className="sm:w-icon sm:h-icon" />
        <span>{label}</span>
      </div>
      <button
        onClick={() => onChange(!checked)}
        aria-label={label}
        aria-checked={checked}
        role="switch"
        className={`relative rounded-full transition-all duration-300 cursor-pointer touch-manipulation shrink-0 border border-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${checked
          ? 'bg-primary shadow-primary-glow-sm'
          : 'bg-control-subtle hover:bg-control'
          } ${isRotated ? 'w-6 h-3.5' : 'w-8 h-icon sm:w-10 sm:h-6'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 bg-on-image-strong rounded-full transition-transform duration-300 shadow-dropdown ${isRotated ? 'w-2.5 h-2.5' : 'w-3.5 h-3.5 sm:w-icon sm:h-icon'} ${checked ? (isRotated ? 'translate-x-2.5' : 'translate-x-3.5 sm:translate-x-4.5') : 'translate-x-0'
            }`}
        />
      </button>
    </div>
  );
}
