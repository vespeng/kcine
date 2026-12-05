/**
 * 影片海报卡片：封面、评分角标与标题；点击按标题搜索并直连播放
 */

import { memo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icons } from '@/components/ui/Icon';
import type { MediaItem } from '@/lib/types';

interface MovieCardProps {
  movie: MediaItem;
  onMovieClick: (movie: MediaItem) => void;
}

export const MovieCard = memo(function MovieCard({ movie, onMovieClick }: MovieCardProps) {
  const [imageError, setImageError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);
  const searchUrl = `/?q=${encodeURIComponent(movie.title)}`;

  return (
    <div className="group relative z-0 hover:z-10 content-visibility-auto">
      <Link
        href={searchUrl}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          onMovieClick(movie);
        }}
        data-focusable
        aria-label={`搜索 ${movie.title}`}
        className="absolute inset-0 z-0 cursor-pointer"
      />

      <div className="relative z-10 pointer-events-none hover:-translate-y-0.5 transition-transform duration-200 ease-out">
        <div className="relative aspect-poster bg-surface overflow-hidden rounded-media">
          {!imageError ? (
            <Image
              src={movie.cover}
              alt={movie.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              loading="eager"
              unoptimized
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
            />
          ) : !fallbackError ? (
            <Image
              src="/placeholder-poster.svg"
              alt={movie.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              unoptimized
              onError={() => setFallbackError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-surface">
              <p className="text-sm text-text-secondary">暂无图片</p>
            </div>
          )}
          {movie.rate && parseFloat(movie.rate) > 0 && (
            <button
              type="button"
              onClick={() => window.open(movie.url, '_blank', 'noopener,noreferrer')}
              aria-label={`在豆瓣中查看 ${movie.title}`}
              title="在豆瓣中查看"
              data-focusable
              className="absolute top-2 right-2 bg-veil-heavy px-2 py-1 flex items-center gap-1 rounded-full z-20 pointer-events-auto hover:scale-105 transition-all shadow-card"
            >
              <Icons.Star size={12} className="text-warning fill-warning" />
              <span className="text-xs font-bold text-white">
                {movie.rate}
              </span>
            </button>
          )}
        </div>
        <div className="p-1">
          <h3 className="font-semibold text-sm text-left text-text line-clamp-1 leading-snug group-hover:text-primary transition-colors">
            {movie.title}
          </h3>
        </div>
      </div>
    </div>
  );
});
