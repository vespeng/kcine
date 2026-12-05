'use client';

/**
 * IPTVSourceManager - Admin UI to manage M3U playlist sources
 */

import { useState } from 'react';
import { useIPTVStore, type IPTVSource } from '@/lib/store/iptv-store';
import { Icons } from '@/components/ui/Icon';
import { hasPermission } from '@/lib/store/auth-store';
import { inputProps } from '@/lib/ui/input-props';

export function IPTVSourceManager() {
  const { sources, addSource, removeSource, updateSource, refreshSources, isLoading } = useIPTVStore();
  const canUseBuiltinSources = hasPermission('iptv_builtin_sources');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const visibleSources = sources.filter((source) => canUseBuiltinSources || source.kind !== 'builtin');

  const handleAdd = () => {
    if (!name.trim() || !url.trim()) return;
    addSource(name.trim(), url.trim());
    setName('');
    setUrl('');
    setShowAdd(false);
    // Auto-refresh after adding (only if not already loading)
    if (!isLoading) {
      setTimeout(() => refreshSources(), 100);
    }
  };

  const startEdit = (source: IPTVSource) => {
    setEditingId(source.id);
    setEditName(source.name);
    setEditUrl(source.url);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
    setEditUrl('');
  };

  const saveEdit = () => {
    if (!editingId || !editName.trim() || !editUrl.trim()) return;
    updateSource(editingId, { name: editName.trim(), url: editUrl.trim() });
    setEditingId(null);
    setEditName('');
    setEditUrl('');
    // Auto-refresh after editing
    if (!isLoading) {
      setTimeout(() => refreshSources(), 100);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-text">
          直播源管理
        </h3>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => refreshSources()}
            disabled={isLoading || visibleSources.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-surface border border-border rounded-control text-text-secondary hover:text-primary hover:border-primary/30 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Icons.RefreshCw size={12} className={isLoading ? 'animate-spin' : ''} />
            刷新
          </button>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs bg-primary text-white rounded-control hover:opacity-90 transition-all cursor-pointer"
          >
            <Icons.Plus size={12} />
            添加源
          </button>
        </div>
      </div>

      {/* Add Source Form */}
      {showAdd && (
        <div className="p-4 bg-surface border border-border rounded-control space-y-3">
          <input
            type="text"
            placeholder="源名称（如：我的IPTV）"
            value={name}
            onChange={(e) => setName(e.target.value)}
            {...inputProps}
            className="w-full px-3 py-2 bg-surface border border-border rounded-control text-sm text-text placeholder:text-text-secondary/50 focus:outline-none focus:border-primary"
          />
          <input
            type="text"
            placeholder="M3U / JSON 链接地址"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            {...inputProps}
            className="w-full px-3 py-2 bg-surface border border-border rounded-control text-sm text-text placeholder:text-text-secondary/50 focus:outline-none focus:border-primary"
          />
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowAdd(false)}
              className="px-3 py-1.5 text-xs text-text-secondary hover:text-text transition-colors cursor-pointer"
            >
              取消
            </button>
            <button
              onClick={handleAdd}
              disabled={!name.trim() || !url.trim()}
              className="px-3 py-1.5 text-xs bg-primary text-white rounded-control hover:opacity-90 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              添加
            </button>
          </div>
        </div>
      )}

      {/* Source List */}
      {visibleSources.length === 0 ? (
        <div className="text-center py-8 text-sm text-text-secondary">
          暂无直播源，请添加 M3U 或 JSON 播放列表链接
        </div>
      ) : (
        <div className="space-y-2">
          {visibleSources.map((source) => (
            <div
              key={source.id}
              className="p-3 bg-surface border border-border rounded-control"
            >
              {editingId === source.id ? (
                /* Edit Mode */
                <div className="space-y-2">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    {...inputProps}
                    className="w-full px-3 py-1.5 bg-surface border border-border rounded-control text-sm text-text focus:outline-none focus:border-primary"
                  />
                  <input
                    type="text"
                    value={editUrl}
                    onChange={(e) => setEditUrl(e.target.value)}
                    {...inputProps}
                    className="w-full px-3 py-1.5 bg-surface border border-border rounded-control text-sm text-text focus:outline-none focus:border-primary"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={cancelEdit}
                      className="min-h-touch px-3 text-xs text-text-secondary hover:text-text transition-colors cursor-pointer"
                    >
                      取消
                    </button>
                    <button
                      onClick={saveEdit}
                      disabled={!editName.trim() || !editUrl.trim()}
                      className="min-h-touch px-3 text-xs bg-primary text-white rounded-control hover:opacity-90 transition-all cursor-pointer disabled:opacity-40"
                    >
                      保存
                    </button>
                  </div>
                </div>
              ) : (
                /* Display Mode */
                <div className="flex items-center justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-text truncate">{source.name}</p>
                      {source.kind === 'builtin' && (
                        <span className="px-2 py-0.5 rounded-full text-2xs font-medium bg-primary/10 text-primary">
                          内置
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-secondary truncate">{source.url}</p>
                  </div>
                  <div className="flex items-center gap-1 ml-2 shrink-0">
                    {source.kind !== 'builtin' ? (
                      <>
                        <button
                          onClick={() => startEdit(source)}
                          aria-label={`编辑来源 ${source.name}`}
                          className="min-h-touch px-2 text-text-secondary hover:text-primary transition-colors cursor-pointer"
                          title="编辑"
                        >
                          <Icons.Edit size={14} />
                        </button>
                        <button
                          onClick={() => removeSource(source.id)}
                          aria-label={`删除来源 ${source.name}`}
                          className="min-h-touch px-2 text-text-secondary hover:text-danger transition-colors cursor-pointer"
                          title="删除"
                        >
                          <Icons.Trash size={14} />
                        </button>
                      </>
                    ) : (
                      <span className="text-2xs text-text-secondary px-2">
                        环境变量提供
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
