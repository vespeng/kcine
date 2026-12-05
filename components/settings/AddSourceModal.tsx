'use client';

import { useRef } from 'react';
import { useAddSourceForm } from './hooks/useAddSourceForm';
import { Button } from '@/components/ui/Button';
import { ModalShell } from '@/components/ui/ModalShell';
import type { VideoSource } from '@/lib/types';
import { inputProps } from '@/lib/ui/input-props';

interface AddSourceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (source: VideoSource) => void;
  existingIds: string[];
  initialValues?: VideoSource | null;
}

export function AddSourceModal({ isOpen, onClose, onAdd, existingIds, initialValues }: AddSourceModalProps) {
  const { name, setName, customId, setCustomId, url, setUrl, error, handleSubmit, isEditing } = useAddSourceForm({
    isOpen,
    existingIds,
    onAdd,
    onClose,
    initialValues,
  });
  const nameInputRef = useRef<HTMLInputElement>(null);

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title={initialValues ? '编辑视频源' : '添加自定义源'}
      initialFocusRef={nameInputRef}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="source-name" className="block mb-2 font-medium text-text">
                源名称
              </label>
              <input
                ref={nameInputRef}
                id="source-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="例如：新视频源"
                {...inputProps}
                className="w-full bg-surface backdrop-blur-md border border-border rounded-control px-4 py-3 text-text placeholder:text-text-secondary focus:outline-none focus:border-primary transition-all duration-400"
              />
            </div>

            <div>
              <label htmlFor="source-id" className="block mb-2 font-medium text-text">
                源 ID
              </label>
              <input
                id="source-id"
                type="text"
                value={customId}
                onChange={(e) => setCustomId(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                placeholder="自动生成，可手动修改"
                disabled={isEditing}
                {...inputProps}
                className="w-full bg-surface backdrop-blur-md border border-border rounded-control px-4 py-3 text-text placeholder:text-text-secondary focus:outline-none focus:border-primary transition-all duration-400 disabled:opacity-50"
              />
              <p className="mt-1 text-xs text-text-secondary">
                用于唯一标识此源，仅支持小写字母、数字和连字符
              </p>
            </div>

            <div>
              <label htmlFor="source-url" className="block mb-2 font-medium text-text">
                接口地址
              </label>
              <input
                id="source-url"
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/api.php/provide/vod"
                {...inputProps}
                className="w-full bg-surface backdrop-blur-md border border-border rounded-control px-4 py-3 text-text placeholder:text-text-secondary focus:outline-none focus:border-primary transition-all duration-400"
              />
            </div>

            {error && (
              <div className="text-sm text-danger bg-danger/8 rounded-control px-4 py-2">
                {error}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                取消
              </Button>
              <Button type="submit" className="flex-1">
                {initialValues ? '保存' : '添加'}
              </Button>
            </div>
          </form>
    </ModalShell>
  );
}
