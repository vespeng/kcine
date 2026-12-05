'use client';

import React from 'react';
import { Video } from '@/lib/types';
import { VideoCard } from '@/components/search/VideoCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Icons } from '@/components/ui/Icon';
import { PageLoading } from '@/components/ui/PageLoading';

interface PremiumContentGridProps {
    videos: Video[];
    loading: boolean;
    hasMore: boolean;
    prefetchRef: React.RefObject<HTMLDivElement | null>;
    loadMoreRef: React.RefObject<HTMLDivElement | null>;
}

const noop = () => {};

export function PremiumContentGrid({
    videos,
    loading,
    hasMore,
    prefetchRef,
    loadMoreRef,
}: PremiumContentGridProps) {
    if (videos.length === 0 && !loading) {
        return <EmptyState icon={Icons.Film} title="暂无内容" />;
    }

    return (
        <>
            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 xl:grid-cols-8 2xl:grid-cols-8 gap-2 md:gap-4 lg:gap-6 max-w-page mx-auto" role="list">
                {videos.map((video, index) => {
                    const videoUrl = `/player?${new URLSearchParams({
                        id: String(video.vod_id),
                        source: video.source,
                        title: video.vod_name,
                        premium: '1',
                    }).toString()}`;

                    return (
                        <VideoCard
                            key={`${video.source}-${video.vod_id}`}
                            video={video}
                            videoUrl={videoUrl}
                            cardId={`${video.source}-${video.vod_id}-${index}`}
                            isActive={false}
                            onCardClick={noop}
                            isPremium
                            showFavorite={false}
                            showSourceBadge={false}
                        />
                    );
                })}
            </div>

            {hasMore && !loading && <div ref={prefetchRef} className="h-1" />}
            {loading && <PageLoading />}
            {hasMore && !loading && <div ref={loadMoreRef} className="h-20" />}
            {!hasMore && videos.length > 0 && (
                <p className="text-center py-12 text-text-secondary">没有更多内容了</p>
            )}
        </>
    );
}
