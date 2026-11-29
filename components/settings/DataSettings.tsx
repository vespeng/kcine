interface DataSettingsProps {
    onExport: () => void;
    onImport: () => void;
    onReset: () => void;
}

export function DataSettings({ onExport, onImport, onReset }: DataSettingsProps) {
    return (
        <div className="bg-surface border border-border rounded-2xl shadow-card p-4 sm:p-6">
            <h2 className="text-lg font-semibold text-text mb-3">数据管理</h2>
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={onExport}
                    className="inline-flex items-center gap-2 min-h-touch px-4 py-2 rounded-full bg-surface border border-border text-text text-sm font-medium hover:bg-primary/10 transition-all duration-200 cursor-pointer"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    导出设置
                </button>
                <button
                    onClick={onImport}
                    className="inline-flex items-center gap-2 min-h-touch px-4 py-2 rounded-full bg-surface border border-border text-text text-sm font-medium hover:bg-primary/10 transition-all duration-200 cursor-pointer"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                    </svg>
                    导入设置
                </button>
                <button
                    onClick={onReset}
                    className="inline-flex items-center gap-2 min-h-touch px-4 py-2 rounded-full bg-danger/10 border border-danger/30 text-danger-dark dark:text-danger-light text-sm font-medium hover:bg-danger/20 transition-all duration-200 cursor-pointer"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    清除所有数据
                </button>
            </div>
        </div>
    );
}
