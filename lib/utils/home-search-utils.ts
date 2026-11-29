import type { SortOption } from '@/lib/store/settings-store';
import type { VideoSource } from '@/lib/types';

const SORT_OPTIONS: readonly SortOption[] = [
  'default',
  'relevance',
  'latency-asc',
  'date-desc',
  'date-asc',
];

export function getSearchPath(isPremium: boolean): string {
  return isPremium ? '/premium' : '/';
}

export function buildSearchHref(isPremium: boolean, query: string): string {
  return `${getSearchPath(isPremium)}?q=${encodeURIComponent(query)}`;
}

export function getScrollPositionKey(isPremium: boolean, query: string): string {
  return `scroll-pos:${buildSearchHref(isPremium, query)}`;
}

export function mergeEnabledSources(
  primary: VideoSource[],
  personal: VideoSource[] = [],
): VideoSource[] {
  const merged = [...primary];
  for (const source of personal) {
    if (!merged.some(item => item.id === source.id)) {
      merged.push(source);
    }
  }
  return merged;
}

export function resolveSortOption(value: string): SortOption {
  return SORT_OPTIONS.includes(value as SortOption) ? value as SortOption : 'default';
}
