export function buildProxyUrl(url: string, origin = '', extraParams?: Record<string, string>): string {
  const params = new URLSearchParams({ url });
  if (extraParams) {
    for (const [key, value] of Object.entries(extraParams)) {
      params.set(key, value);
    }
  }
  return `${origin}/api/proxy?${params.toString()}`;
}

export function buildIPTVPlaylistProxyUrl(url: string, ua?: string, referer?: string): string {
  const params = new URLSearchParams({ url });
  if (ua) params.set('ua', ua);
  if (referer) params.set('referer', referer);
  return `/api/iptv?${params.toString()}`;
}

export function buildIPTVStreamProxyUrl(url: string, ua?: string, referer?: string): string {
  const params = new URLSearchParams({ url });
  if (ua) params.set('ua', ua);
  if (referer) params.set('referer', referer);
  return `/api/iptv/stream?${params.toString()}`;
}

function decodeProxyTarget(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function unwrapProxyUrl(target: string): string {
  const trimmed = target.trim();
  if (trimmed.startsWith('proxy://')) {
    const match = trimmed.match(/(?:^|[?&])(?:ext|url)=([^&]+)/i);
    return match?.[1] ? decodeProxyTarget(match[1]) : trimmed;
  }
  if (trimmed.includes('/api/proxy?url=')) {
    const match = trimmed.match(/[?&]url=([^&]+)/);
    return match?.[1] ? decodeProxyTarget(match[1]) : trimmed;
  }
  return trimmed;
}

function proxyUriInTag(line: string, base: URL, origin: string): string {
  const uriMatch = line.match(/URI="([^"]+)"/);
  if (uriMatch && uriMatch[1]) {
    const uri = uriMatch[1];
    if (uri.includes('/api/proxy')) {
      return line;
    }
    try {
      const absoluteUrl = new URL(uri, base).toString();
      const proxiedUrl = buildProxyUrl(absoluteUrl, origin);
      return line.replace(/URI="[^"]+"/, `URI="${proxiedUrl}"`);
    } catch {
      return line;
    }
  }
  return line;
}

export async function processM3u8Content(
  content: string,
  baseUrl: string,
  origin: string
): Promise<string> {
  const lines = content.split('\n');
  const base = new URL(baseUrl);

  const processedLines = lines.map(line => {
    const trimmed = line.trim();

    if (trimmed.startsWith('#EXT-X-KEY:')) {
      return proxyUriInTag(trimmed, base, origin);
    }

    if (trimmed.startsWith('#EXT-X-MAP:')) {
      return proxyUriInTag(trimmed, base, origin);
    }

    if (trimmed.startsWith('#EXT-X-MEDIA:')) {
      return proxyUriInTag(trimmed, base, origin);
    }

    if (trimmed.startsWith('#EXT-X-STREAM-INF:')) {
      return line;
    }

    if (trimmed.startsWith('#') || !trimmed) {
      return line;
    }

    if (trimmed.includes('/api/proxy')) {
      return line;
    }

    try {
      const absoluteUrl = new URL(trimmed, base).toString();
      return buildProxyUrl(absoluteUrl, origin);
    } catch {
      return line;
    }
  });

  return processedLines.join('\n');
}
