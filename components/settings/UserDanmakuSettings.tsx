'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icon';
import { SettingsSection } from './SettingsSection';
import { userSourcesStore, type DanmakuApiEntry } from '@/lib/store/user-sources-store';
import { settingsStore } from '@/lib/store/settings-store';
import { hasPermission } from '@/lib/store/auth-store';

export function UserDanmakuSettings() {
  const [apis, setApis] = useState<DanmakuApiEntry[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [systemApiUrl, setSystemApiUrl] = useState('');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const state = userSourcesStore.getState();
    setApis(state.danmakuApis);
    setActiveId(state.activeDanmakuApiId);
    setSystemApiUrl(settingsStore.getSettings().danmakuApiUrl);

    const unsub = userSourcesStore.subscribe(() => {
      const s = userSourcesStore.getState();
      setApis(s.danmakuApis);
      setActiveId(s.activeDanmakuApiId);
    });
    const unsub2 = settingsStore.subscribe(() => {
      setSystemApiUrl(settingsStore.getSettings().danmakuApiUrl);
    });
    return () => { unsub(); unsub2(); };
  }, []);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) {
      setError('名称和 URL 不能为空');
      return;
    }
    try {
      new URL(url);
    } catch {
      setError('请输入有效的 URL');
      return;
    }
    const id = `danmaku-${Date.now().toString(36)}`;
    userSourcesStore.addDanmakuApi({ id, name: name.trim(), url: url.trim() });
    setName('');
    setUrl('');
    setError('');
  };

  return (
    <SettingsSection title="弹幕 API" description="管理你的弹幕 API，选择当前使用的 API。">
      <div className="space-y-4">
        {/* Add form */}
        <form onSubmit={handleAdd} className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              placeholder="API 名称"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(''); }}
              className="min-w-0 flex-1 rounded-control border border-border bg-surface px-3 py-2 text-sm text-text placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
            />
            <input
              type="text"
              placeholder="API URL (https://...)"
              value={url}
              onChange={(e) => { setUrl(e.target.value); setError(''); }}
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

        {/* API list with radio select */}
        <div className="space-y-2" role="radiogroup" aria-label="弹幕 API 选择">
          <button
            type="button"
            role="radio"
            aria-checked={activeId === null}
            onClick={() => userSourcesStore.setActiveDanmakuApi(null)}
            className={`flex w-full items-center gap-3 rounded-control border bg-surface px-3.5 py-2 text-left transition-all cursor-pointer ${activeId === null ? 'border-primary/40 bg-primary/5' : 'border-border hover:border-primary/25'
              }`}
          >
            <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${activeId === null ? 'border-primary' : 'border-border'
              }`}>
              {activeId === null && <span className="w-2 h-2 rounded-full bg-primary" />}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-text">使用系统默认</p>
              {systemApiUrl && (
                <p className="text-2xs text-text-secondary truncate">
                  {hasPermission('danmaku_api') ? systemApiUrl : '内置 API'}
                </p>
              )}
              {!systemApiUrl && (
                <p className="text-2xs text-text-secondary">未配置系统弹幕 API</p>
              )}
            </div>
          </button>

          {apis.map(api => (
            <div key={api.id} className={`flex items-center gap-3 rounded-control border bg-surface px-3.5 py-2 ${activeId === api.id ? 'border-primary/40 bg-primary/5' : 'border-border'
              }`}>
              <button
                type="button"
                role="radio"
                aria-checked={activeId === api.id}
                onClick={() => userSourcesStore.setActiveDanmakuApi(api.id)}
                className="flex flex-1 items-center gap-3 min-w-0 text-left cursor-pointer"
              >
                <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${activeId === api.id ? 'border-primary' : 'border-border'
                  }`}>
                  {activeId === api.id && <span className="w-2 h-2 rounded-full bg-primary" />}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-text truncate">{api.name}</p>
                  <p className="text-2xs text-text-secondary truncate">{api.url}</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => userSourcesStore.removeDanmakuApi(api.id)}
                aria-label={`删除 ${api.name}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-danger/10 hover:text-danger cursor-pointer"
              >
                <Icons.Trash size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </SettingsSection>
  );
}
