'use client';

import { Icons } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { PageHeader } from '@/components/ui/PageHeader';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

interface FavoritesPageHeaderProps {
  count: number;
  sortBy: 'date' | 'title';
  onSortChange: (sort: 'date' | 'title') => void;
  onClearAll: () => void;
}

export function FavoritesPageHeader({
  count,
  sortBy,
  onSortChange,
  onClearAll,
}: FavoritesPageHeaderProps) {
  return (
    <PageHeader
      title="我的收藏"
      subtitle={`共 ${count} 个视频`}
      actions={
        <>
          <SegmentedControl
            size="sm"
            options={[
              { label: '最新添加', value: 'date' },
              { label: '标题排序', value: 'title' },
            ]}
            value={sortBy}
            onChange={onSortChange}
          />
          {count > 0 && (
            <Button variant="secondary" size="sm" onClick={onClearAll}>
              <Icons.Trash size={16} />
              清空收藏
            </Button>
          )}
        </>
      }
    />
  );
}
