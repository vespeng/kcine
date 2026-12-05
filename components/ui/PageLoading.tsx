import { Spinner } from './Spinner';

interface PageLoadingProps {
  label?: string;
  size?: 'sm' | 'md' | 'lgSm' | 'lg' | 'xl';
  className?: string;
}

export function PageLoading({
  label = '加载中',
  size = 'lg',
  className = '',
}: PageLoadingProps) {
  return (
    <div className={`flex justify-center py-12 ${className}`} role="status">
      <div className="flex flex-col items-center gap-3">
        <Spinner size={size} />
        <p className="text-sm text-text-secondary">{label}</p>
      </div>
    </div>
  );
}
