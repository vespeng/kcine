'use client';

import { Suspense, useMemo } from 'react';
import { HomeFeatured } from '@/components/home/HomeFeatured';
import { SearchPageLayout } from '@/components/layout/SearchPageLayout';
import { useHomePage } from '@/lib/hooks/useHomePage';
import { useDirectPlay } from '@/lib/hooks/useDirectPlay';
import { useLatencyPing } from '@/lib/hooks/useLatencyPing';
import { Spinner } from '@/components/ui/Spinner';

function HomePage() {
  const {
    query,
    hasSearched,
    loading,
    results,
    availableSources,
    handleSearch,
    handleReset,
    sourceIssue,
    handleRetrySources,
  } = useHomePage();
  const { status: directPlayStatus, handleDirectPlay, resetDirectPlay } = useDirectPlay();

  // Real-time latency pinging
  const sourceUrls = useMemo(() =>
    availableSources.flatMap((source) =>
      source.baseUrl ? [{ id: source.id, baseUrl: source.baseUrl }] : []
    ),
    [availableSources]
  );

  const { latencies } = useLatencyPing({
    sourceUrls,
    enabled: hasSearched && results.length > 0,
  });

  return (
    <SearchPageLayout
      query={query}
      hasSearched={hasSearched}
      loading={loading}
      results={results}
      availableSources={availableSources}
      latencies={latencies}
      onSearch={handleSearch}
      onReset={handleReset}
      sourceIssue={sourceIssue}
      onRetrySources={handleRetrySources}
      featured={<HomeFeatured onMovieClick={handleDirectPlay} directPlayStatus={directPlayStatus} onResetDirectPlay={resetDirectPlay} />}
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="xl" label="加载中" />
      </div>
    }>
      <HomePage />
    </Suspense>
  );
}
