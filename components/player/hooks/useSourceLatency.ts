'use client';

import { useCallback, useEffect, useState } from 'react';
import { settingsStore } from '@/lib/store/settings-store';
import type { SourceInfo } from '../source-types';

function getSourcePingUrl(sourceId: string): string | null {
  const settings = settingsStore.getSettings();
  const allConfigs = [...settings.sources, ...settings.premiumSources];
  return allConfigs.find(source => source.id === sourceId)?.baseUrl || null;
}

async function pingSource(sourceId: string): Promise<{ source: string; latency: number | undefined }> {
  const pingUrl = getSourcePingUrl(sourceId);
  if (!pingUrl) return { source: sourceId, latency: undefined };

  try {
    const response = await fetch('/api/ping', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: pingUrl }),
    });
    if (!response.ok) return { source: sourceId, latency: undefined };
    const data = await response.json();
    return { source: sourceId, latency: data.latency as number | undefined };
  } catch {
    return { source: sourceId, latency: undefined };
  }
}

export function useSourceLatency(sources?: SourceInfo[]) {
  const [latencies, setLatencies] = useState<Record<string, number>>({});
  const [isLoadingLatency, setIsLoadingLatency] = useState(false);

  useEffect(() => {
    if (!sources) return;
    const missing = sources.filter(source => source.latency === undefined);
    if (missing.length === 0 || sources.length <= 1) return;

    Promise.all(missing.map(source => pingSource(source.source))).then(results => {
      setLatencies(previous => {
        const updated = { ...previous };
        results.forEach(({ source, latency }) => {
          if (latency !== undefined) updated[source] = latency;
        });
        return updated;
      });
    });
  }, [sources]);

  const refreshLatencies = useCallback(async () => {
    if (!sources) return;
    setIsLoadingLatency(true);
    const results = await Promise.all(sources.map(source => pingSource(source.source)));
    const nextLatencies: Record<string, number> = {};
    results.forEach(({ source, latency }) => {
      if (latency !== undefined) nextLatencies[source] = latency;
    });
    setLatencies(nextLatencies);
    setIsLoadingLatency(false);
  }, [sources]);

  return { latencies, isLoadingLatency, refreshLatencies };
}
