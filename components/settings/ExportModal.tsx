'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ModalShell } from '@/components/ui/ModalShell';

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (includeSearchHistory: boolean, includeWatchHistory: boolean) => void;
}

export function ExportModal({ isOpen, onClose, onExport }: ExportModalProps) {
  const [includeSearchHistory, setIncludeSearchHistory] = useState(true);
  const [includeWatchHistory, setIncludeWatchHistory] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setIncludeSearchHistory(true);
      setIncludeWatchHistory(true);
    }
  }, [isOpen]);

  const handleExport = () => {
    onExport(includeSearchHistory, includeWatchHistory);
    onClose();
  };

  return (
    <ModalShell
      isOpen={isOpen}
      onClose={onClose}
      title="导出设置"
    >
      <div className="space-y-4 mb-6">
            <p className="text-text-secondary text-sm">
              选择要导出的内容：
            </p>

            {/* Checkbox for Search History */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSearchHistory}
                onChange={(e) => setIncludeSearchHistory(e.target.checked)}
                className="hidden"
              />
              <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${includeSearchHistory
                  ? 'bg-primary border-primary'
                  : 'border-text-secondary'
                }`}>
                {includeSearchHistory && (
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </div>
              <span className="text-text">搜索历史</span>
            </label>

            {/* Checkbox for Watch History */}
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeWatchHistory}
                onChange={(e) => setIncludeWatchHistory(e.target.checked)}
                className="hidden"
              />
              <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all duration-200 ${includeWatchHistory
                  ? 'bg-primary border-primary'
                  : 'border-text-secondary'
                }`}>
                {includeWatchHistory && (
                  <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </div>
              <span className="text-text">观看历史</span>
            </label>

            <div className="text-xs text-text-secondary bg-surface/50 rounded-control p-3 mt-4">
              注意：源设置将始终包含在导出中
            </div>
          </div>

          <div className="flex gap-3 flex-wrap">
            <Button variant="secondary" onClick={onClose} className="flex-1">
              取消
            </Button>
            <Button onClick={handleExport} className="flex-1">
              导出
            </Button>
          </div>
    </ModalShell>
  );
}
