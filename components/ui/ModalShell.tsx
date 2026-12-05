'use client';

import { useEffect, useId, useRef } from 'react';
import type { ReactNode, RefObject } from 'react';
import { trapFocus } from '@/lib/accessibility/focus-management';
import { Icons } from './Icon';
import { ModalBackdrop } from './ModalBackdrop';

interface ModalShellProps {
  isOpen: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  variant?: 'dialog' | 'alertdialog';
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
}

export function ModalShell({
  isOpen,
  onClose,
  title,
  description,
  children,
  variant = 'dialog',
  initialFocusRef,
  className = '',
}: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = 'hidden';
    const releaseFocus = dialogRef.current ? trapFocus(dialogRef.current) : () => {};
    initialFocusRef?.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      releaseFocus();
      document.documentElement.style.overflow = '';
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose, initialFocusRef]);

  if (!isOpen) return null;

  return (
    <>
      <ModalBackdrop isOpen={isOpen} onClose={onClose} />
      <div
        ref={dialogRef}
        role={variant}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        className={`fixed top-1/2 left-1/2 z-modal w-modal max-w-md -translate-x-1/2 -translate-y-1/2 animate-slide-up ${className}`}
      >
        <div className="bg-surface backdrop-blur-xl border border-border rounded-container shadow-overlay p-6 flex flex-col max-h-modal">
          <div className="flex items-center justify-between gap-4 mb-4">
            <h2 id={titleId} className="text-xl font-semibold text-text">
              {title}
            </h2>
            {variant === 'dialog' && (
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭弹窗"
                className="w-8 h-8 flex items-center justify-center rounded-full bg-surface border border-border text-text hover:bg-primary/10 transition-all duration-200 cursor-pointer"
              >
                <Icons.X size={18} />
              </button>
            )}
          </div>
          {description && (
            <p id={descriptionId} className="text-sm text-text-secondary mb-6">
              {description}
            </p>
          )}
          {children}
        </div>
      </div>
    </>
  );
}
