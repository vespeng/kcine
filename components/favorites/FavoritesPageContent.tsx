'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppShell } from '@/components/layout/AppShell';
import { PageContainer } from '@/components/layout/PageContainer';
import { FavoritesPageHeader } from '@/components/favorites/FavoritesPageHeader';
import { FavoritesGrid } from '@/components/favorites/FavoritesGrid';
import { FavoritesSidebar } from '@/components/favorites/FavoritesSidebar';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Spinner } from '@/components/ui/Spinner';
import { useFavorites } from '@/lib/store/favorites-store';

interface FavoritesPageContentProps {
  isPremium?: boolean;
}

export function FavoritesPageContent({
  isPremium = false,
}: FavoritesPageContentProps) {
  const router = useRouter();
  const { favorites, clearFavorites } = useFavorites(isPremium);
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');
  const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);

  const sortedFavorites = useMemo(() => {
    if (sortBy === 'title') {
      return [...favorites].sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
    }

    return favorites;
  }, [favorites, sortBy]);

  return (
    <AppShell
      isPremium={isPremium}
      onReset={() => router.push(isPremium ? '/premium' : '/')}
      className="bg-bg bg-page bg-fixed"
    >
      <PageContainer className="py-8">
        <div className="mx-auto max-w-content space-y-8">
          <FavoritesPageHeader
            count={favorites.length}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onClearAll={() => setIsClearDialogOpen(true)}
          />

          <FavoritesGrid favorites={sortedFavorites} isPremium={isPremium} />
        </div>
      </PageContainer>

      <FavoritesSidebar isPremium={isPremium} />

      <ConfirmDialog
        isOpen={isClearDialogOpen}
        title="清空收藏"
        message="确定要清空所有收藏吗？此操作不可撤销。"
        confirmText="清空"
        cancelText="取消"
        onConfirm={() => {
          clearFavorites();
          setIsClearDialogOpen(false);
        }}
        onCancel={() => setIsClearDialogOpen(false)}
        dangerous
      />
    </AppShell>
  );
}

export function FavoritesPageFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Spinner size="xl" label="加载中" />
    </div>
  );
}
