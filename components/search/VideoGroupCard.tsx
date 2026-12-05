'use client';

/**
 * VideoGroupCard 将同名视频聚合为单张卡片，并保留最低延迟源作为入口。
 */

import { memo, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/Badge';
import { Icons } from '@/components/ui/Icon';
import { LatencyBadge } from '@/components/ui/LatencyBadge';
import { FavoriteButton } from '@/components/favorites/FavoriteButton';
import { Video } from '@/lib/types';
import { parseVideoTitle } from '@/lib/utils/video';
import { storeGroupedSources } from '@/lib/utils/grouped-sources-cache';

export interface GroupedVideo {
    /** 延迟最低的代表视频 */
    representative: Video;
    /** 分组内全部视频 */
    videos: Video[];
    /** 分组名称 */
    name: string;
}

interface VideoGroupCardProps {
    group: GroupedVideo;
    cardId: string;
    isActive: boolean;
    onCardClick: (e: React.MouseEvent, cardId: string, videoUrl: string) => void;
    isPremium?: boolean;
    latencies?: Record<string, number>;
}

export const VideoGroupCard = memo<VideoGroupCardProps>(({
    group,
    cardId,
    isActive,
    onCardClick,
    isPremium = false,
    latencies = {},
}) => {
    const { representative, videos, name } = group;

    const bestLatency = useMemo(() => {
        const currentLatencies = videos.map(v => latencies[v.source] ?? v.latency).filter(l => l !== undefined) as number[];
        return currentLatencies.length > 0 ? Math.min(...currentLatencies) : undefined;
    }, [videos, latencies]);

    const videoUrl = useMemo(() => {
        const params = new URLSearchParams({
            id: String(representative.vod_id),
            source: representative.source,
            title: representative.vod_name,
        });

        if (videos.length > 1) {
            const groupData = videos.map(v => ({
                id: v.vod_id,
                source: v.source,
                sourceName: v.sourceName,
                latency: v.latency,
                pic: v.vod_pic,
                typeName: v.type_name,
                remarks: v.vod_remarks,
            }));
            const cacheKey = storeGroupedSources(groupData);
            if (cacheKey) {
                params.set('gs', cacheKey);
            }
        }

        if (isPremium) {
            params.set('premium', '1');
        }

        return `/player?${params.toString()}`;
    }, [representative, videos, isPremium]);

    return (
        <div className="group relative z-0 hover:z-10 h-full" role="listitem">
            <Link
                href={videoUrl}
                onClick={(e) => onCardClick(e, cardId, videoUrl)}
                aria-label={`${name} - ${videos.length} 个源${representative.vod_remarks ? ` - ${representative.vod_remarks}` : ''}`}
                prefetch={false}
                data-focusable
                className="absolute inset-0 z-0 cursor-pointer"
            />

            <div className="relative z-10 pointer-events-none h-full hover:-translate-y-0.5 transition-transform duration-200 ease-out">
                <div className="relative aspect-poster bg-surface overflow-hidden rounded-media">
                    {representative.vod_pic ? (
                        <Image
                            src={representative.vod_pic}
                            alt={name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 640px) 33vw, (max-width: 1024px) 20vw, 16vw"
                            loading="eager"
                            unoptimized
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                                const target = e.currentTarget as HTMLImageElement;
                                target.style.opacity = '0';
                            }}
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center">
                            <Icons.Film size={64} className="text-text-secondary" />
                        </div>
                    )}

                    <div className="absolute inset-0 flex flex-col items-center justify-center -z-10 gap-2">
                        <Icons.Film size={48} className="text-text-secondary opacity-40" />
                        <span className="text-xs text-text-secondary opacity-60 px-2 text-center line-clamp-2">{name}</span>
                    </div>

                    <div className="absolute top-2 left-2 right-2 z-10 flex items-center justify-between gap-1">
                        <Badge variant="primary" className="bg-primary shrink-0">
                            <Icons.Layers size={12} className="mr-1" />
                            {videos.length} 源
                        </Badge>
                        {bestLatency !== undefined && (
                            <LatencyBadge latency={bestLatency} className="shrink-0" />
                        )}
                    </div>

                    <div className={`absolute top-2 right-2 z-20 transition-opacity duration-200 pointer-events-auto ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                        <FavoriteButton
                            videoId={representative.vod_id}
                            source={representative.source}
                            title={name}
                            poster={representative.vod_pic}
                            sourceName={representative.sourceName}
                            type={representative.type_name}
                            year={representative.vod_year}
                            remarks={representative.vod_remarks}
                            sourceMap={Object.fromEntries(videos.map((video) => [video.source, video.vod_id]))}
                            size={16}
                            className="shadow-card"
                            isPremium={isPremium}
                        />
                    </div>

                    <div
                        className={`absolute inset-0 bg-veil-strong transition-opacity duration-300 ${isActive ? 'opacity-100 lg:opacity-0 lg:group-hover:opacity-100' : 'opacity-0 lg:group-hover:opacity-100'
                            }`}
                    >
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                            {isActive && (
                                <div className="lg:hidden text-white/90 text-xs mb-2 font-medium">
                                    再次点击播放 →
                                </div>
                            )}
                            {representative.type_name && (
                                <Badge variant="secondary" className="text-xs mb-2">
                                    {representative.type_name}
                                </Badge>
                            )}
                            {representative.vod_year && (
                                <div className="flex items-center gap-1 text-white/80 text-xs">
                                    <Icons.Calendar size={12} />
                                    <span>{representative.vod_year}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-1">
                    <h3 className="font-semibold text-sm text-left text-text line-clamp-1 leading-snug group-hover:text-primary transition-colors">
                        {parseVideoTitle(name).cleanTitle}
                    </h3>
                </div>
            </div>
        </div>
    );
});

VideoGroupCard.displayName = 'VideoGroupCard';
