'use client';

import { useRef } from 'react';
import { Button } from './Button';
import { ModalShell } from './ModalShell';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
  dangerous?: boolean;
}

export function ConfirmDialog({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = '确认',
  cancelText = '取消',
  variant = 'warning',
  dangerous = false,
}: ConfirmDialogProps) {
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const variantStyles = {
    danger: 'bg-danger hover:bg-danger-dark',
    warning: 'bg-primary hover:brightness-110',
    info: 'bg-primary hover:brightness-110',
  };
  const finalVariant = dangerous ? 'danger' : variant;

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onCancel}
      title={title}
      description={message}
      variant="alertdialog"
      initialFocusRef={cancelButtonRef}
    >
      <div className="flex gap-3 justify-end">
        <Button ref={cancelButtonRef} variant="secondary" onClick={onCancel} className="min-w-cta">
          {cancelText}
        </Button>
        <Button onClick={onConfirm} className={`min-w-cta ${variantStyles[finalVariant]}`}>
          {confirmText}
        </Button>
      </div>
    </ModalShell>
  );
}
