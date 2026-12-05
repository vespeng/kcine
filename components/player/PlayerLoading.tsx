import { Spinner } from '@/components/ui/Spinner';

export function PlayerLoading() {
  return (
    <div className="w-full aspect-video rounded-media border border-border bg-panel flex flex-col items-center justify-center gap-4">
      <Spinner size="lgSm" label="加载中" />
      <p className="text-sm text-white/70">正在加载视频详情…</p>
    </div>
  );
}
