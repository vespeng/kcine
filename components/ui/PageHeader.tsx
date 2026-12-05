'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { Icons } from './Icon';

interface PageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  backHref?: string;
  onBack?: () => void;
  actions?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  subtitle,
  backHref,
  onBack,
  actions,
  className = '',
}: PageHeaderProps) {
  const router = useRouter();
  const backClass = 'w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-surface border border-border text-text hover:bg-primary/10 transition-all duration-200 cursor-pointer';
  const backIcon = <Icons.ChevronLeft size={20} />;

  return (
    <div className={`flex items-center justify-between gap-3 sm:gap-4 flex-wrap ${className}`}>
      <div className="flex items-center gap-3 sm:gap-4">
        {backHref ? (
          <Link href={backHref} className={backClass} aria-label="返回" data-focusable>
            {backIcon}
          </Link>
        ) : (
          <button
            type="button"
            onClick={onBack ?? (() => router.back())}
            className={backClass}
            aria-label="返回"
            title="返回上一页"
            data-focusable
          >
            {backIcon}
          </button>
        )}
        <div className="min-w-0">
          <h1 className="flex items-center gap-2 text-xl font-bold leading-tight text-text sm:text-2xl">
            {title}
          </h1>
          {subtitle && <p className="mt-1 text-sm text-text-secondary">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
