'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icon';
import { Switch } from '@/components/ui/Switch';
import { type SearchDisplayMode, type LocaleOption } from '@/lib/store/settings-store';
import { OptionCard } from './OptionCard';
import { SettingsSection } from './SettingsSection';
import { SettingsField } from './SettingsField';

interface DisplaySettingsProps {
    realtimeLatency: boolean;
    searchDisplayMode: SearchDisplayMode;
    rememberScrollPosition: boolean;
    locale: LocaleOption;
    blockedCategories: string[];
    onRealtimeLatencyChange: (enabled: boolean) => void;
    onSearchDisplayModeChange: (mode: SearchDisplayMode) => void;
    onRememberScrollPositionChange: (enabled: boolean) => void;
    onLocaleChange: (locale: LocaleOption) => void;
    onBlockedCategoriesChange: (categories: string[]) => void;
}

export function DisplaySettings({
    realtimeLatency,
    searchDisplayMode,
    rememberScrollPosition,
    locale,
    blockedCategories,
    onRealtimeLatencyChange,
    onSearchDisplayModeChange,
    onRememberScrollPositionChange,
    onLocaleChange,
    onBlockedCategoriesChange,
}: DisplaySettingsProps) {
    const [newCategory, setNewCategory] = useState('');

    const addCategory = () => {
        const trimmed = newCategory.trim();
        if (!trimmed) return;
        if (blockedCategories.includes(trimmed)) {
            setNewCategory('');
            return;
        }
        onBlockedCategoriesChange([...blockedCategories, trimmed]);
        setNewCategory('');
    };

    const removeCategory = (category: string) => {
        onBlockedCategoriesChange(blockedCategories.filter((item) => item !== category));
    };

    return (
        <SettingsSection
            title="显示设置"
            description="控制页面回显、搜索呈现与内容过滤。"
        >
            <div className="space-y-6">
                <SettingsField
                    icon={Icons.History}
                    title="记住滚动位置"
                    description="退出或刷新页面后，自动恢复到之前的滚动位置。"
                    action={(
                        <Switch
                            checked={rememberScrollPosition}
                            onChange={onRememberScrollPositionChange}
                            ariaLabel="记住滚动位置开关"
                        />
                    )}
                />

                <SettingsField
                    icon={Icons.Clock}
                    title="实时延迟显示"
                    description="开启后，搜索结果中的延迟数值每 5 秒更新一次。"
                    action={(
                        <Switch
                            checked={realtimeLatency}
                            onChange={onRealtimeLatencyChange}
                            ariaLabel="实时延迟显示开关"
                        />
                    )}
                />

                <SettingsField
                    icon={Icons.Search}
                    title="搜索结果显示方式"
                    description="选择搜索结果的展示模式。"
                >
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <OptionCard
                            label="默认显示"
                            description="每个源的结果单独显示"
                            selected={searchDisplayMode === 'normal'}
                            onClick={() => onSearchDisplayModeChange('normal')}
                        />
                        <OptionCard
                            label="合并同名源"
                            description="相同名称的视频合并为一个卡片"
                            selected={searchDisplayMode === 'grouped'}
                            onClick={() => onSearchDisplayModeChange('grouped')}
                        />
                    </div>
                </SettingsField>

                <SettingsField
                    icon={Icons.Languages}
                    title="界面语言"
                    description="切换界面显示的中文字体与用词。"
                >
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <OptionCard
                            label="简体中文"
                            description="使用简体中文显示界面"
                            selected={locale === 'zh-CN'}
                            onClick={() => onLocaleChange('zh-CN')}
                        />
                        <OptionCard
                            label="繁體中文"
                            description="使用繁體中文顯示界面"
                            selected={locale === 'zh-TW'}
                            onClick={() => onLocaleChange('zh-TW')}
                        />
                    </div>
                </SettingsField>

                <SettingsField
                    icon={Icons.Tag}
                    title="内容类目过滤"
                    description="添加后，匹配该类目关键词的搜索结果将被隐藏。"
                >
                    <div className="space-y-3">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && addCategory()}
                                placeholder="输入类目关键词..."
                                className="min-w-0 flex-1 rounded-control border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-secondary focus:border-primary focus:outline-none"
                            />
                            <Button
                                size="xs"
                                onClick={addCategory}
                                disabled={!newCategory.trim()}
                            >
                                添加
                            </Button>
                        </div>
                        {blockedCategories.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {blockedCategories.map((category) => (
                                    <span
                                        key={category}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-danger/20 bg-danger/10 px-2.5 py-1 text-xs text-danger"
                                    >
                                        {category}
                                        <button
                                            type="button"
                                            onClick={() => removeCategory(category)}
                                            aria-label={`移除 ${category}`}
                                            className="cursor-pointer text-danger/70 transition-colors hover:text-danger-dark"
                                        >
                                            <Icons.X size={12} />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </SettingsField>
            </div>
        </SettingsSection>
    );
}
