import { Button } from '@/components/ui/Button';
import { Icons } from '@/components/ui/Icon';
import { SettingsSection } from './SettingsSection';

interface DataSettingsProps {
    onExport: () => void;
    onImport: () => void;
    onReset: () => void;
}

export function DataSettings({ onExport, onImport, onReset }: DataSettingsProps) {
    return (
        <SettingsSection
            title="数据管理"
            description="导出、导入或清除当前设备的配置与记录。"
        >
            <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={onExport}>
                    <Icons.Download size={14} />
                    导出设置
                </Button>
                <Button variant="secondary" size="sm" onClick={onImport}>
                    <Icons.RefreshCw size={14} />
                    导入设置
                </Button>
                <Button variant="danger" size="sm" onClick={onReset}>
                    <Icons.Trash size={14} />
                    清除所有数据
                </Button>
            </div>
        </SettingsSection>
    );
}
