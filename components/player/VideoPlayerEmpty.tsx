'use client';

import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Icons } from '@/components/ui/Icon';

export function VideoPlayerEmpty() {
    return (
        <Card hover={false} padded={false} className="p-6">
            <div className="aspect-video bg-surface backdrop-blur-glass rounded-media flex items-center justify-center overflow-hidden">
                <EmptyState icon={Icons.TV} title="暂无播放源" size="lg" />
            </div>
        </Card>
    );
}
