import { EmptyState } from '@/components/ui/EmptyState';
import { Icons } from '@/components/ui/Icon';

export function FavoritesEmptyState() {
  return (
    <EmptyState
      icon={Icons.Inbox}
      title="暂无收藏"
      description="点击视频上的心形按钮即可收藏"
      size="lg"
      className="h-full"
    />
  );
}
