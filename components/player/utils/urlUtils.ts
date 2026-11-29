import { buildProxyUrl, unwrapProxyUrl } from '@/lib/utils/proxy-utils';

export function getCopyUrl(src: string, type: 'original' | 'proxy' = 'original'): string {
  let urlToCopy = src;

  if (type === 'original') {
    urlToCopy = unwrapProxyUrl(urlToCopy);
  } else if (type === 'proxy') {
    if (!urlToCopy.includes('/api/proxy?url=')) {
      urlToCopy = buildProxyUrl(urlToCopy, window.location.origin);
    } else if (urlToCopy.startsWith('/')) {
      urlToCopy = `${window.location.origin}${urlToCopy}`;
    }
  }

  return urlToCopy;
}

export function getProxyUrl(src: string): string {
  if (!src) return '';
  if (src.includes('/api/proxy')) return src;

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return buildProxyUrl(src, origin);
}
