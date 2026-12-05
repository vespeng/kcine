'use client';

import { AddSourceModal } from '@/components/settings/AddSourceModal';
import { AppShell } from '@/components/layout/AppShell';
import { PageContainer } from '@/components/layout/PageContainer';
import { ExportModal } from '@/components/settings/ExportModal';
import { ImportModal } from '@/components/settings/ImportModal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { SourceSettings } from '@/components/settings/SourceSettings';
import { SortSettings } from '@/components/settings/SortSettings';
import { DataSettings } from '@/components/settings/DataSettings';
import { AccountSettings } from '@/components/settings/AccountSettings';
import { DisplaySettings } from '@/components/settings/DisplaySettings';
import { PlayerSettings } from '@/components/settings/PlayerSettings';
import { SettingsGroup } from '@/components/settings/SettingsGroup';
import { SettingsHeader } from '@/components/settings/SettingsHeader';
import { UserSourceSettings } from '@/components/settings/UserSourceSettings';
import { UserDanmakuSettings } from '@/components/settings/UserDanmakuSettings';
import { PermissionGate } from '@/components/PermissionGate';
import { hasPermission } from '@/lib/store/auth-store';
import { useSettingsPage } from './hooks/useSettingsPage';

export default function SettingsPage() {
  const {
    sources,
    sortBy,
    realtimeLatency,
    searchDisplayMode,
    fullscreenType,
    seekStepSeconds,
    isAddModalOpen,
    isExportModalOpen,
    isImportModalOpen,
    isResetDialogOpen,
    isRestoreDefaultsDialogOpen,
    setIsAddModalOpen,
    setIsExportModalOpen,
    setIsImportModalOpen,
    setIsResetDialogOpen,
    setIsRestoreDefaultsDialogOpen,
    handleSourcesChange,
    handleAddSource,
    handleSortChange,
    handleExport,
    handleImportFile,
    handleImportLink,
    subscriptions,
    handleAddSubscription,
    handleRemoveSubscription,
    handleRefreshSubscription,
    handleRestoreDefaults,
    handleResetAll,
    editingSource,
    handleEditSource,
    setEditingSource,
    handleRealtimeLatencyChange,
    handleSearchDisplayModeChange,
    handleFullscreenTypeChange,
    proxyMode,
    handleProxyModeChange,
    handleSeekStepSecondsChange,
    rememberScrollPosition,
    handleRememberScrollPositionChange,
    locale,
    handleLocaleChange,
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
  } = useSettingsPage();

  return (
    <AppShell className="bg-bg bg-page bg-fixed">
      <PageContainer className="py-8">
        <div className="mx-auto max-w-content space-y-10">
          <SettingsHeader />

          <AccountSettings />

          <SettingsGroup title="播放与显示">
            <PermissionGate permission="player_settings">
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
                showDanmakuApi={hasPermission('danmaku_api')}
              />
            </PermissionGate>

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

          <SettingsGroup title="内容与偏好">
            <UserSourceSettings />
            <UserDanmakuSettings />
            <SortSettings sortBy={sortBy} onSortChange={handleSortChange} />
          </SettingsGroup>

          <SettingsGroup title="来源与数据">
            <PermissionGate permission="source_management">
              <SourceSettings
                sources={sources}
                onSourcesChange={handleSourcesChange}
                onRestoreDefaults={() => setIsRestoreDefaultsDialogOpen(true)}
                onAddSource={() => {
                  setEditingSource(null);
                  setIsAddModalOpen(true);
                }}
                onEditSource={handleEditSource}
              />
            </PermissionGate>

            <PermissionGate permission="data_management">
              <DataSettings
                onExport={() => setIsExportModalOpen(true)}
                onImport={() => setIsImportModalOpen(true)}
                onReset={() => setIsResetDialogOpen(true)}
              />
            </PermissionGate>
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
        existingIds={sources.map(s => s.id)}
        initialValues={editingSource}
      />

      <ExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onExport={handleExport}
      />

      <ImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportFile={handleImportFile}
        onImportLink={handleImportLink}
        subscriptions={subscriptions}
        onAddSubscription={handleAddSubscription}
        onRemoveSubscription={handleRemoveSubscription}
        onRefreshSubscription={handleRefreshSubscription}
      />

      <ConfirmDialog
        isOpen={isRestoreDefaultsDialogOpen}
        title="恢复默认源"
        message="这将重置所有视频源为默认配置。自定义源将被删除。是否继续？"
        confirmText="恢复"
        cancelText="取消"
        onConfirm={handleRestoreDefaults}
        onCancel={() => setIsRestoreDefaultsDialogOpen(false)}
      />

      <ConfirmDialog
        isOpen={isResetDialogOpen}
        title="清除所有数据"
        message="这将删除所有设置、历史记录、Cookie 和缓存。此操作不可撤销。是否继续？"
        confirmText="清除"
        cancelText="取消"
        onConfirm={handleResetAll}
        onCancel={() => setIsResetDialogOpen(false)}
        dangerous
      />
    </AppShell>
  );
}
