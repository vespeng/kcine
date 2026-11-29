import { EmptyState } from '@/components/ui/EmptyState';
import { Icons } from '@/components/ui/Icon';

export function HistoryEmptyState() {
  return (
    <EmptyState
      icon={Icons.Inbox}
      title="暂无观看历史"
      description="您观看的视频会自动记录在这里"
      size="lg"
      className="h-full"
    />
  );
}
