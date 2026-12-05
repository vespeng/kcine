'use client';

import { Icons } from '@/components/ui/Icon';
import { FilterChip } from '@/components/ui/FilterChip';
import { useRuntimeFeatures } from '@/components/RuntimeFeaturesProvider';
import { OptionCard } from './OptionCard';
import { SettingsSection } from './SettingsSection';
import { SettingsField } from './SettingsField';
import {
    type ProxyMode,
    DEFAULT_SEEK_STEP_SECONDS,
    MIN_SEEK_STEP_SECONDS,
    MAX_SEEK_STEP_SECONDS,
} from '@/lib/store/settings-store';

interface PlayerSettingsProps {
    fullscreenType: 'auto' | 'native' | 'window';
    onFullscreenTypeChange: (type: 'auto' | 'native' | 'window') => void;
    proxyMode: ProxyMode;
    onProxyModeChange: (mode: ProxyMode) => void;
    seekStepSeconds: number;
    onSeekStepSecondsChange: (value: number) => void;
    danmakuApiUrl: string;
    onDanmakuApiUrlChange: (url: string) => void;
    danmakuOpacity: number;
    onDanmakuOpacityChange: (value: number) => void;
    danmakuFontSize: number;
    onDanmakuFontSizeChange: (value: number) => void;
    danmakuDisplayArea: number;
    onDanmakuDisplayAreaChange: (value: number) => void;
    showDanmakuApi?: boolean;
}

const DANMAKU_FONT_SIZES = [14, 18, 20, 24, 28];
const DANMAKU_DISPLAY_AREAS = [
    { value: 0.25, label: '1/4屏' },
    { value: 0.5, label: '半屏' },
    { value: 0.75, label: '3/4屏' },
    { value: 1.0, label: '全屏' },
];
const SEEK_STEP_PRESETS = [5, 10, 15, 30, 60];

export function PlayerSettings({
    fullscreenType,
    onFullscreenTypeChange,
    proxyMode,
    onProxyModeChange,
    seekStepSeconds,
    onSeekStepSecondsChange,
    danmakuApiUrl,
    onDanmakuApiUrlChange,
    danmakuOpacity,
    onDanmakuOpacityChange,
    danmakuFontSize,
    onDanmakuFontSizeChange,
    danmakuDisplayArea,
    onDanmakuDisplayAreaChange,
    showDanmakuApi = true,
}: PlayerSettingsProps) {
    const { mediaProxyEnabled, restrictionSummary } = useRuntimeFeatures();
    const effectiveProxyMode = mediaProxyEnabled ? proxyMode : 'none';

    return (
        <SettingsSection
            title="播放器设置"
            description="调整全屏、跳转、代理与弹幕的默认行为。"
        >
            <div className="space-y-6">
                <SettingsField
                    icon={Icons.Maximize}
                    title="默认全屏方式"
                    description="选择桌面端点击播放器全屏按钮时的行为。"
                >
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <OptionCard
                            label="系统全屏"
                            description="进入浏览器原生全屏状态"
                            selected={fullscreenType === 'native'}
                            onClick={() => onFullscreenTypeChange('native')}
                        />
                        <OptionCard
                            label="网页全屏"
                            description="播放器填满当前浏览器窗口"
                            selected={fullscreenType === 'window'}
                            onClick={() => onFullscreenTypeChange('window')}
                        />
                    </div>
                </SettingsField>

                <SettingsField
                    icon={Icons.FastForward}
                    title="快进 / 快退间隔"
                    description="控制键盘 J / L、方向键和双击手势每次跳转的秒数。"
                >
                    <div className="space-y-3">
                        <div className="flex flex-wrap gap-2">
                            {SEEK_STEP_PRESETS.map((seconds) => (
                                <FilterChip
                                    key={seconds}
                                    size="sm"
                                    active={seekStepSeconds === seconds}
                                    onClick={() => onSeekStepSecondsChange(seconds)}
                                >
                                    {seconds} 秒
                                </FilterChip>
                            ))}
                        </div>

                        <div className="max-w-xs">
                            <label className="mb-2 block text-xs font-medium text-text">
                                自定义秒数
                            </label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={MIN_SEEK_STEP_SECONDS}
                                    max={MAX_SEEK_STEP_SECONDS}
                                    step="1"
                                    inputMode="numeric"
                                    value={seekStepSeconds}
                                    onChange={(e) => {
                                        if (e.target.value === '') return;
                                        const nextValue = Number(e.target.value);
                                        if (Number.isNaN(nextValue)) return;
                                        onSeekStepSecondsChange(nextValue);
                                    }}
                                    className="w-full rounded-control border border-border bg-surface px-3 py-2 text-sm text-text transition-colors placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
                                />
                                <span className="text-sm text-text-secondary">秒</span>
                            </div>
                            <p className="mt-1.5 text-xs text-text-secondary">
                                范围 {MIN_SEEK_STEP_SECONDS}-{MAX_SEEK_STEP_SECONDS} 秒，默认 {DEFAULT_SEEK_STEP_SECONDS} 秒
                            </p>
                        </div>
                    </div>
                </SettingsField>

                <SettingsField
                    icon={Icons.Globe}
                    title="代理播放模式"
                    description="控制视频播放时的网络请求策略。"
                >
                    {mediaProxyEnabled ? (
                        <div className="space-y-3">
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                                <OptionCard
                                    label="智能重试"
                                    description="直连优先，失败时尝试代理"
                                    selected={effectiveProxyMode === 'retry'}
                                    onClick={() => onProxyModeChange('retry')}
                                />
                                <OptionCard
                                    label="仅直连"
                                    description="不使用代理，失败则报错"
                                    selected={effectiveProxyMode === 'none'}
                                    onClick={() => onProxyModeChange('none')}
                                />
                                <OptionCard
                                    label="总是代理"
                                    description="所有请求都通过代理转发"
                                    selected={effectiveProxyMode === 'always'}
                                    onClick={() => onProxyModeChange('always')}
                                />
                            </div>
                            <div className="rounded-control border border-border bg-inset px-3.5 py-3">
                                <div className="text-xs font-semibold text-text">内置代理端点</div>
                                <code className="mt-1 block break-all rounded-control bg-surface px-2.5 py-1.5 text-xs text-text">
                                    /api/proxy?url=&lt;encoded-video-url&gt;
                                </code>
                                <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                                    该配置指向当前 KCine 部署的内置代理，仅在 Docker 或传统 Node.js 自托管完整模式下启用。
                                </p>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-control border border-warning/30 bg-warning/10 px-3.5 py-3">
                            <div className="text-sm font-semibold text-text">当前部署仅支持直连播放</div>
                            <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                                {restrictionSummary}
                            </p>
                            <p className="mt-2 text-xs text-text-secondary">
                                内置代理端点为 /api/proxy，但当前部署模式已禁用该端点。
                            </p>
                        </div>
                    )}
                </SettingsField>

                <SettingsField
                    icon={Icons.Danmaku}
                    title="弹幕设置"
                    description="配置弹幕 API、透明度、字号与显示区域。"
                >
                    <div className="space-y-4">
                        {showDanmakuApi && (
                            <div>
                                <label className="mb-2 block text-xs font-medium text-text">
                                    API 地址
                                </label>
                                <input
                                    type="text"
                                    placeholder="https://your-danmu-api.example.com"
                                    value={danmakuApiUrl}
                                    onChange={(e) => onDanmakuApiUrlChange(e.target.value)}
                                    className="w-full rounded-control border border-border bg-surface px-3 py-2 text-sm text-text transition-colors placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
                                />
                                <p className="mt-1.5 text-xs text-text-secondary">
                                    兼容 <a href="https://github.com/huangxd-/danmu_api" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">danmu_api</a> 格式的弹幕聚合服务
                                </p>
                            </div>
                        )}

                        <div>
                            <label className="mb-2 block text-xs font-medium text-text">
                                弹幕透明度：{Math.round(danmakuOpacity * 100)}%
                            </label>
                            <input
                                type="range"
                                min="10"
                                max="100"
                                value={Math.round(danmakuOpacity * 100)}
                                onChange={(e) => onDanmakuOpacityChange(parseInt(e.target.value) / 100)}
                                className="h-2 w-full accent-primary"
                            />
                        </div>

                        <div>
                            <span className="mb-2 block text-xs font-medium text-text">弹幕字号</span>
                            <div className="flex flex-wrap gap-2">
                                {DANMAKU_FONT_SIZES.map((size) => (
                                    <FilterChip
                                        key={size}
                                        size="sm"
                                        active={danmakuFontSize === size}
                                        onClick={() => onDanmakuFontSizeChange(size)}
                                    >
                                        {size}px
                                    </FilterChip>
                                ))}
                            </div>
                        </div>

                        <div>
                            <span className="mb-2 block text-xs font-medium text-text">弹幕显示区域</span>
                            <div className="flex flex-wrap gap-2">
                                {DANMAKU_DISPLAY_AREAS.map(({ value, label }) => (
                                    <FilterChip
                                        key={value}
                                        size="sm"
                                        active={danmakuDisplayArea === value}
                                        onClick={() => onDanmakuDisplayAreaChange(value)}
                                    >
                                        {label}
                                    </FilterChip>
                                ))}
                            </div>
                        </div>
                    </div>
                </SettingsField>
            </div>
        </SettingsSection>
    );
}
