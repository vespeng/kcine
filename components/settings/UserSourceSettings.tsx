'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icon';
import { Switch } from '@/components/ui/Switch';
import { SettingsSection } from './SettingsSection';
import { userSourcesStore } from '@/lib/store/user-sources-store';
import type { VideoSource } from '@/lib/types';

export function UserSourceSettings() {
  const [sources, setSources] = useState<VideoSource[]>([]);
  const [name, setName] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setSources(userSourcesStore.getSources());
    const unsub = userSourcesStore.subscribe(() => {
      setSources(userSourcesStore.getSources());
    });
    return unsub;
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !baseUrl.trim()) {
      setError('名称和接口地址不能为空');
      return;
    }
    try {
      new URL(baseUrl);
    } catch {
      setError('请输入有效的 URL');
      return;
    }

    const id = `user-${name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${Date.now().toString(36)}`;
    const source: VideoSource = {
      id,
      name: name.trim(),
      baseUrl: baseUrl.trim(),
      searchPath: '/provide/vod',
      detailPath: '/provide/vod',
      enabled: true,
    };
    userSourcesStore.addSource(source);
    setName('');
    setBaseUrl('');
    setError('');
  };

  return (
    <SettingsSection title="个人视频源" description="添加你自己的视频源，不影响其他用户。">
      <div className="space-y-4">
        {/* Add form */}
        <form onSubmit={handleAdd} className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              placeholder="源名称"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              className="min-w-0 flex-1 rounded-control border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              placeholder="接口地址 (https://...)"
              value={baseUrl}
              onChange={(e) => { setBaseUrl(e.target.value); setError(''); }}
              className="min-w-0 flex-[2] rounded-control border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
            />
            <Button type="submit" size="xs" className="shrink-0">
              <Icons.Plus size={14} />
              添加
            </Button>
          </div>
          {error && (
            <p className="text-xs text-danger">{error}</p>
          )}
        </form>

        {/* Source list */}
        {sources.length > 0 && (
          <div className="space-y-2">
            {sources.map(source => (
              <div
                key={source.id}
                className="flex items-center justify-between rounded-control border border-border bg-surface px-3.5 py-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Switch
                    checked={source.enabled !== false}
                    onChange={() => userSourcesStore.toggleSource(source.id)}
                    ariaLabel={`切换 ${source.name} 状态`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-text truncate">{source.name}</p>
                    <p className="text-2xs text-text-secondary truncate">{source.baseUrl}</p>
                  </div>
                </div>
                <button
                  onClick={() => userSourcesStore.removeSource(source.id)}
                  aria-label={`删除 ${source.name}`}
                  className="min-h-touch px-2 text-text-secondary hover:text-danger transition-colors cursor-pointer shrink-0"
                >
                  <Icons.Trash size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {sources.length === 0 && (
          <p className="text-xs text-text-secondary text-center py-4">
            还没有个人视频源，添加一个试试吧。
          </p>
        )}
      </div>
    </SettingsSection>
  );
}
