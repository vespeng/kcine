/**
 * FavoritesHeader - Header component for favorites sidebar
 * Matches HistoryHeader design for consistency
 */

import { Icons } from '@/components/ui/Icon';

interface FavoritesHeaderProps {
    onClose: () => void;
}

export function FavoritesHeader({ onClose }: FavoritesHeaderProps) {
    return (
        <header className="flex items-center justify-between mb-6 pb-4 border-b border-border">
            <div className="flex items-center gap-3">
                <Icons.Heart size={24} className="text-primary" />
                <h2
                    id="favorites-sidebar-title"
                    className="text-xl font-semibold text-text"
                >
                    我的收藏
                </h2>
            </div>
            <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-border cursor-pointer"
                aria-label="关闭"
            >
                <Icons.X size={18} className="text-text-secondary" />
            </button>
        </header>
    );
}
