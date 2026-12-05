'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { FilterChip } from '@/components/ui/FilterChip';
import { Icons } from '@/components/ui/Icon';
import { useDropdownDismiss } from '@/lib/hooks/useDropdownDismiss';
import type { PremiumSourceGroup } from './PremiumSourcesProvider';

export interface PremiumTag {
    id: string;
    label: string;
    value: string;
}

interface PremiumCategoryFilterProps {
    /** 左侧导航当前选中的订阅源 */
    source: PremiumSourceGroup;
    selectedTags: PremiumTag[];
    onToggleTag: (tag: PremiumTag) => void;
}

/**
 * 高级内容分类筛选：交互与普通模式 CategoryFilter 一致，
 * 「筛选」按钮展开文档流内的分类标签面板，支持多选
 */
export function PremiumCategoryFilter({
    source,
    selectedTags,
    onToggleTag,
}: PremiumCategoryFilterProps) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // 切换订阅源时收起面板，避免残留上一源的分类
    useEffect(() => {
        setIsDropdownOpen(false);
    }, [source.sourceId]);

    const closeDropdown = useCallback(() => setIsDropdownOpen(false), []);
    useDropdownDismiss(isDropdownOpen, containerRef, closeDropdown);

    return (
        <div ref={containerRef} className="mb-8 pt-2 px-1">
            <div className="flex items-center gap-3 flex-wrap">
                <FilterChip
                    active={isDropdownOpen}
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    aria-expanded={isDropdownOpen}
                    className="flex items-center gap-1"
                >
                    筛选
                    <Icons.ChevronDown
                        size={14}
                        className={`transition-transform duration-250 ${isDropdownOpen ? 'rotate-180' : ''}`}
                    />
                </FilterChip>
            </div>

            {/* 标签面板：文档流内高度过渡展开，推下后续内容 */}
            <div
                className={`grid transition-all duration-250 ease-fluid ${
                    isDropdownOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
            >
                <div className="overflow-hidden">
                    <div className="mt-3 rounded-container bg-surface backdrop-blur-xl border border-border p-6 flex flex-col gap-4">
                        <div className="flex items-start gap-4">
                            <span className="w-16 pt-1.5 text-sm text-text-secondary select-none shrink-0">
                                分类
                            </span>
                            <div className="flex flex-wrap gap-2">
                                <FilterChip
                                    active={selectedTags.length === 0}
                                    onClick={() => onToggleTag({ id: 'all', label: '全部', value: '' })}
                                >
                                    全部
                                </FilterChip>
                                {source.categories.map((category) => {
                                    const tag: PremiumTag = {
                                        id: `${source.sourceId}:${category.id}`,
                                        label: category.name,
                                        value: `${source.sourceId}:${category.id}`,
                                    };
                                    return (
                                        <FilterChip
                                            key={tag.id}
                                            active={selectedTags.some((item) => item.id === tag.id)}
                                            onClick={() => onToggleTag(tag)}
                                        >
                                            {tag.label}
                                        </FilterChip>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
