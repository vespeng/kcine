export const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

export function isDesktopViewport(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

export function getGridColumnCount(element: HTMLElement | null): number {
  if (!element) return 3;
  const columns = getComputedStyle(element).gridTemplateColumns.split(' ').filter(Boolean);
  return columns.length || 3;
}
