import { FavoriteButton } from '@/components/favorites/FavoriteButton';

interface PlayerFavoriteActionProps {
  videoId: string;
  source: string;
  title: string;
  poster?: string;
  typeName?: string;
  videoYear?: string;
  sourceMap: Record<string, string | number>;
  isPremium: boolean;
}

export function PlayerFavoriteAction({
  videoId,
  source,
  title,
  poster,
  typeName,
  videoYear,
  sourceMap,
  isPremium,
}: PlayerFavoriteActionProps) {
  return (
    <div className="flex items-center gap-4 mt-4">
      <FavoriteButton
        videoId={videoId}
        source={source}
        title={title}
        poster={poster}
        type={typeName}
        year={videoYear}
        sourceMap={sourceMap}
        size={20}
        isPremium={isPremium}
      />
      <span className="text-sm text-text-secondary">收藏这个视频</span>
    </div>
  );
}
