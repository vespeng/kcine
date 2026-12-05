'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { PageContainer } from '@/components/layout/PageContainer';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Icons } from '@/components/ui/Icon';
import { PageHeader } from '@/components/ui/PageHeader';
import { Spinner } from '@/components/ui/Spinner';
import { useHistory } from '@/lib/store/history-store';
import { HistoryList } from './HistoryList';

interface HistoryPageContentProps {
  isPremium?: boolean;
}

/**
 * 观看历史独立页面：页头（返回 / 计数 / 清空）+ 历史列表（含观看进度与日期）
 */
export function HistoryPageContent({ isPremium = false }: HistoryPageContentProps) {
  const router = useRouter();
  const { viewingHistory, removeFromHistory, clearHistory } = useHistory(isPremium);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    isOpen: boolean;
    showIdentifier?: string;
    isClearAll?: boolean;
  }>({ isOpen: false });

  const confirmDelete = () => {
    if (deleteConfirm.isClearAll) {
      clearHistory();
    } else if (deleteConfirm.showIdentifier) {
      removeFromHistory(deleteConfirm.showIdentifier);
    }
    setDeleteConfirm({ isOpen: false });
  };

  return (
    <AppShell
      isPremium={isPremium}
      onReset={() => router.push(isPremium ? '/premium' : '/')}
      className="bg-bg bg-page bg-fixed"
    >
      <PageContainer className="py-8">
        <div className="mx-auto max-w-content space-y-8">
          <PageHeader
            title="观看历史"
            subtitle={`共 ${viewingHistory.length} 条记录`}
            actions={viewingHistory.length > 0 ? (
              <Button variant="secondary" size="sm" onClick={() => setDeleteConfirm({ isOpen: true, isClearAll: true })}>
                <Icons.Trash size={14} />
                清空历史
              </Button>
            ) : undefined}
          />

          <HistoryList
            history={viewingHistory}
            onRemove={(showIdentifier) => setDeleteConfirm({ isOpen: true, showIdentifier })}
            isPremium={isPremium}
          />
        </div>
      </PageContainer>

      <ConfirmDialog
        isOpen={deleteConfirm.isOpen}
        title={deleteConfirm.isClearAll ? '清空历史记录' : '删除历史记录'}
        message={
          deleteConfirm.isClearAll
            ? '确定要清空所有观看历史吗？此操作无法撤销。'
            : '确定要删除这条历史记录吗？'
        }
        onConfirm={confirmDelete}
        onCancel={() => setDeleteConfirm({ isOpen: false })}
        confirmText="删除"
        cancelText="取消"
        variant="danger"
      />
    </AppShell>
  );
}

export function HistoryPageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Spinner size="xl" label="加载中" />
    </div>
  );
}
