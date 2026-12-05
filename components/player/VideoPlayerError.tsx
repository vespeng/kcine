'use client';

import { Button } from '@/components/ui/Button';
import { StatusCard } from '@/components/ui/StatusCard';
import { Icons } from '@/components/ui/Icon';

interface VideoPlayerErrorProps {
    error: string;
    onBack: () => void;
    onRetry: () => void;
    retryCount: number;
    maxRetries: number;
}

export function VideoPlayerError({
    error,
    onBack,
    onRetry,
    retryCount,
    maxRetries,
}: VideoPlayerErrorProps) {
    const isCompatibilityError =
        error.includes('不支持') || error.includes('格式') || error.includes('编码');

    return (
        <div className="aspect-video bg-black rounded-media flex items-center justify-center">
            <div role="alert" aria-live="assertive" aria-atomic="true" className="w-full flex justify-center">
                <StatusCard
                    icon={Icons.AlertTriangle}
                    tone="danger"
                    title="播放失败"
                    description={
                        <>
                            <span>{error}</span>
                            {isCompatibilityError && (
                                <span className="mt-1 block text-xs">
                                    建议使用 Chrome、Edge 或 Safari 浏览器以获得最佳兼容性
                                </span>
                            )}
                        </>
                    }
                    width="md"
                    className="animate-scale-in"
                >
                    <div className="flex gap-3 justify-center flex-wrap">
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={onBack}
                            className="flex items-center gap-2 min-w-cta"
                        >
                            <Icons.ChevronLeft size={16} />
                            <span>返回</span>
                        </Button>
                        {retryCount < maxRetries && (
                            <Button
                                size="sm"
                                onClick={onRetry}
                                className="flex items-center gap-2 min-w-cta"
                            >
                                <Icons.RefreshCw size={16} />
                                <span>重试 ({retryCount}/{maxRetries})</span>
                            </Button>
                        )}
                    </div>
                </StatusCard>
            </div>
        </div>
    );
}
