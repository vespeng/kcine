import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icon';
import { SourceManager } from '@/components/settings/SourceManager';
import { SettingsSection } from './SettingsSection';
import type { VideoSource } from '@/lib/types';
import { PREMIUM_SOURCES } from '@/lib/api/premium-sources';

interface PremiumSourceSettingsProps {
    sources: VideoSource[];
    onSourcesChange: (sources: VideoSource[]) => void;
    onRestoreDefaults: () => void;
    onAddSource: () => void;
    onEditSource?: (source: VideoSource) => void;
}

export function PremiumSourceSettings({
    sources,
    onSourcesChange,
    onRestoreDefaults,
    onAddSource,
    onEditSource,
}: PremiumSourceSettingsProps) {
    const [showAllSources, setShowAllSources] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredSources = sources.filter(source =>
        source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        source.baseUrl.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const displayedSources = showAllSources || searchQuery
        ? filteredSources
        : filteredSources.slice(0, 10);

    const handleToggle = (id: string) => {
        const updated = sources.map(s =>
            s.id === id ? { ...s, enabled: !s.enabled } : s
        );
        onSourcesChange(updated);
    };

    const handleDelete = (id: string) => {
        const updated = sources.filter(s => s.id !== id);
        onSourcesChange(updated);
    };

    const handleReorder = (id: string, direction: 'up' | 'down') => {
        const currentIndex = sources.findIndex(s => s.id === id);
        if (currentIndex === -1) return;

        const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
        if (newIndex < 0 || newIndex >= sources.length) return;

        const updated = [...sources];
        [updated[currentIndex], updated[newIndex]] = [updated[newIndex], updated[currentIndex]];

        updated.forEach((s, idx) => s.priority = idx + 1);
        onSourcesChange(updated);
    };

    return (
        <SettingsSection
            title="高级源管理"
            description="调整高级内容来源的优先级、启用状态与自定义来源。"
            headerAction={(
                <>
                    <Button variant="secondary" size="sm" onClick={onRestoreDefaults}>
                        恢复默认
                    </Button>
                    <Button size="sm" onClick={onAddSource}>
                        <Icons.Plus size={14} />
                        添加源
                    </Button>
                </>
            )}
        >
            <div className="space-y-4">
                <div className="relative">
                    <Icons.Search
                        size={16}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary"
                    />
                    <input
                        type="text"
                        placeholder="搜索源..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full rounded-control border border-border bg-surface py-2 pl-8 pr-3 text-sm text-text transition-all duration-200 placeholder:text-text-secondary focus:border-primary focus:outline-none"
                    />
                </div>

                <SourceManager
                    sources={displayedSources}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                    onReorder={handleReorder}
                    onEdit={onEditSource}
                    defaultIds={PREMIUM_SOURCES.map(s => s.id)}
                />

                {!searchQuery && sources.length > 10 && (
                    <Button
                        variant="secondary"
                        size="sm"
                        className="w-full"
                        onClick={() => setShowAllSources(!showAllSources)}
                    >
                        {showAllSources ? '收起' : `显示全部 (${sources.length})`}
                    </Button>
                )}
            </div>
        </SettingsSection>
    );
}
