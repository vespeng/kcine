import { Icons } from '@/components/ui/Icon';
import { SettingsSection } from './SettingsSection';
import { type SortOption } from '@/lib/store/settings-store';
import { sortOptions } from '@/lib/store/settings-helpers';

interface SortSettingsProps {
    sortBy: SortOption;
    onSortChange: (sort: SortOption) => void;
}

const SORT_DESCRIPTIONS: Record<SortOption, string> = {
    'default': '综合来源与匹配度',
    'relevance': '按搜索词匹配度优先',
    'latency-asc': '低延迟来源优先',
    'date-desc': '最新发布优先',
    'date-asc': '较早发布优先',
    'rating-desc': '高评分内容优先',
    'name-asc': '按名称升序',
    'name-desc': '按名称降序',
};

export function SortSettings({ sortBy, onSortChange }: SortSettingsProps) {
    return (
        <SettingsSection
            title="搜索结果排序"
            description="设置搜索结果的默认排序方式。"
        >
            <div className="divide-y divide-border overflow-hidden rounded-control border border-border">
                {(Object.keys(sortOptions) as SortOption[]).map((option) => {
                    const selected = sortBy === option;

                    return (
                        <button
                            key={option}
                            type="button"
                            onClick={() => onSortChange(option)}
                            aria-pressed={selected}
                            className={`flex min-h-11 w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left transition-colors cursor-pointer ${selected ? 'bg-primary/5' : 'hover:bg-primary/5'
                                }`}
                        >
                            <span className="min-w-0">
                                <span className={`block text-sm font-medium ${selected ? 'text-primary' : 'text-text'}`}>
                                    {sortOptions[option]}
                                </span>
                                <span className="mt-0.5 block text-xs text-text-secondary">
                                    {SORT_DESCRIPTIONS[option]}
                                </span>
                            </span>
                            <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${selected
                                    ? 'border-primary bg-primary text-white'
                                    : 'border-border text-transparent'
                                    }`}
                                aria-hidden="true"
                            >
                                <Icons.Check size={11} />
                            </span>
                        </button>
                    );
                })}
            </div>
        </SettingsSection>
    );
}
