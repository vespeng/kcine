'use client';

import { AddSourceModal } from '@/components/settings/AddSourceModal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { PremiumSourceSettings } from '@/components/settings/PremiumSourceSettings';
import { DisplaySettings } from '@/components/settings/DisplaySettings';
import { PlayerSettings } from '@/components/settings/PlayerSettings';
import { AccountSettings } from '@/components/settings/AccountSettings';
import { AdminGate } from '@/components/AdminGate';
import { AppShell } from '@/components/layout/AppShell';
import { PageContainer } from '@/components/layout/PageContainer';
import { PageHeader } from '@/components/ui/PageHeader';
import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { usePremiumSettingsPage } from './hooks/usePremiumSettingsPage';
import { usePremiumTheme } from '@/lib/hooks/usePremiumTheme';

export default function PremiumSettingsPage() {
    usePremiumTheme(true);
    const {
        premiumSources,
        isAddModalOpen,
        isRestoreDefaultsDialogOpen,
        setIsAddModalOpen,
        setIsRestoreDefaultsDialogOpen,
        handleSourcesChange,
        handleAddSource,
        handleRestoreDefaults,
        editingSource,
        handleEditSource,
        setEditingSource,
        // Display settings
        realtimeLatency,
        searchDisplayMode,
        fullscreenType,
        proxyMode,
        seekStepSeconds,
        rememberScrollPosition,
        handleRealtimeLatencyChange,
        handleSearchDisplayModeChange,
        handleFullscreenTypeChange,
        handleProxyModeChange,
        handleSeekStepSecondsChange,
        handleRememberScrollPositionChange,
        locale,
        handleLocaleChange,
        // Danmaku settings
        danmakuApiUrl,
        handleDanmakuApiUrlChange,
        danmakuOpacity,
        handleDanmakuOpacityChange,
        danmakuFontSize,
        handleDanmakuFontSizeChange,
        danmakuDisplayArea,
        handleDanmakuDisplayAreaChange,
        blockedCategories,
        handleBlockedCategoriesChange,
    } = usePremiumSettingsPage();

    return (
        <AdminGate>
        <AppShell isPremium className="bg-bg bg-page bg-fixed">
            <PageContainer className="py-8">
                <div className="mx-auto max-w-content space-y-10">
                    <PageHeader
                        title="高级模式设置"
                        subtitle="管理高级模式的内容源和偏好设置"
                        backHref="/premium"
                    />

                    <AccountSettings />

                    <SettingsGroup title="播放与显示">
                        <PlayerSettings
                            fullscreenType={fullscreenType}
                            onFullscreenTypeChange={handleFullscreenTypeChange}
                            proxyMode={proxyMode}
                            onProxyModeChange={handleProxyModeChange}
                            seekStepSeconds={seekStepSeconds}
                            onSeekStepSecondsChange={handleSeekStepSecondsChange}
                            danmakuApiUrl={danmakuApiUrl}
                            onDanmakuApiUrlChange={handleDanmakuApiUrlChange}
                            danmakuOpacity={danmakuOpacity}
                            onDanmakuOpacityChange={handleDanmakuOpacityChange}
                            danmakuFontSize={danmakuFontSize}
                            onDanmakuFontSizeChange={handleDanmakuFontSizeChange}
                            danmakuDisplayArea={danmakuDisplayArea}
                            onDanmakuDisplayAreaChange={handleDanmakuDisplayAreaChange}
                        />

                        <DisplaySettings
                            realtimeLatency={realtimeLatency}
                            searchDisplayMode={searchDisplayMode}
                            rememberScrollPosition={rememberScrollPosition}
                            onRealtimeLatencyChange={handleRealtimeLatencyChange}
                            onSearchDisplayModeChange={handleSearchDisplayModeChange}
                            onRememberScrollPositionChange={handleRememberScrollPositionChange}
                            locale={locale}
                            onLocaleChange={handleLocaleChange}
                            blockedCategories={blockedCategories}
                            onBlockedCategoriesChange={handleBlockedCategoriesChange}
                        />
                    </SettingsGroup>

                    <SettingsGroup title="高级内容源">
                        <PremiumSourceSettings
                            sources={premiumSources}
                            onSourcesChange={handleSourcesChange}
                            onRestoreDefaults={() => setIsRestoreDefaultsDialogOpen(true)}
                            onAddSource={() => {
                                setEditingSource(null);
                                setIsAddModalOpen(true);
                            }}
                            onEditSource={handleEditSource}
                        />
                    </SettingsGroup>
                </div>
            </PageContainer>

            {/* Modals */}
            <AddSourceModal
                isOpen={isAddModalOpen}
                onClose={() => {
                    setIsAddModalOpen(false);
                    setEditingSource(null);
                }}
                onAdd={handleAddSource}
                existingIds={premiumSources.map(s => s.id)}
                initialValues={editingSource}
            />

            <ConfirmDialog
                isOpen={isRestoreDefaultsDialogOpen}
                title="恢复默认高级源"
                message="这将重置所有高级源为默认配置。自定义源将被删除。是否继续？"
                confirmText="恢复"
                cancelText="取消"
                onConfirm={handleRestoreDefaults}
                onCancel={() => setIsRestoreDefaultsDialogOpen(false)}
            />
        </AppShell>
        </AdminGate>
    );
}
