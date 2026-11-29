import { EmptyState } from '@/components/ui/EmptyState';
import { Icons } from '@/components/ui/Icon';

export function SearchHistoryEmptyState() {
  return <EmptyState icon={Icons.Clock} title="暂无搜索历史" size="sm" />;
}
