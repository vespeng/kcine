'use client';

import { Info, LogOut, Shield } from 'lucide-react';
import { getSession } from '@/lib/store/auth-store';
import type { LoginMode } from './account-settings-model';

interface SessionProfileCardProps {
  session: NonNullable<ReturnType<typeof getSession>>;
  onLogout: () => void;
}

export function SessionProfileCard({ session, onLogout }: SessionProfileCardProps) {
  return (
    <div className="flex items-center justify-between gap-4 p-4 bg-surface border border-border rounded-control">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg border border-border">
          {session.name.charAt(0)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-text truncate">{session.name}</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            <Shield size={12} className={session.role === 'super_admin' || session.role === 'admin' ? 'text-primary' : 'text-text-secondary'} />
            <span className="text-xs text-text-secondary">
              {session.role === 'super_admin' ? '超级管理员' : session.role === 'admin' ? '管理员' : '观众'}
            </span>
            {session.username && <span className="text-xs text-text-secondary">@{session.username}</span>}
            {session.mode && (
              <span className="text-xs text-text-secondary">
                {session.mode === 'managed' ? '托管账户模式' : '环境变量模式'}
              </span>
            )}
          </div>
        </div>
      </div>

      <button
        onClick={onLogout}
        className="flex items-center gap-2 px-3 py-1.5 text-sm bg-surface border border-border rounded-control text-text-secondary hover:text-danger hover:border-danger/30 transition-all duration-200 cursor-pointer"
      >
        <LogOut size={14} />
        退出登录
      </button>
    </div>
  );
}

interface AuthModeNoticeProps {
  isManagedMode: boolean;
  loginMode: LoginMode;
}

export function AuthModeNotice({ isManagedMode, loginMode }: AuthModeNoticeProps) {
  return (
    <div className="flex items-start gap-3 p-4 bg-primary/5 border border-border rounded-control">
      <Info className="text-text-secondary shrink-0 mt-0.5" size={16} />
      <div className="space-y-1">
        <p className="text-xs text-text-secondary">
          当前登录模式：
          <span className="text-text ml-1">
            {isManagedMode ? 'Redis 托管账户' : loginMode === 'legacy_password' ? '环境变量密码登录' : '未启用'}
          </span>
        </p>
        {isManagedMode ? (
          <p className="text-xs text-text-secondary">
            托管模式下由超级管理员直接在此页面管理账户，修改会立即写入服务端存储。
          </p>
        ) : (
          <p className="text-xs text-text-secondary">
            环境变量模式下可继续使用 <code className="px-1 py-0.5 bg-surface rounded text-2xs">ADMIN_PASSWORD</code> 与 <code className="px-1 py-0.5 bg-surface rounded text-2xs">ACCOUNTS</code> 配置访问控制。
          </p>
        )}
      </div>
    </div>
  );
}
