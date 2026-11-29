import { NextRequest } from 'next/server';
import { withRetry } from '@/lib/api/retry-core';

interface FetchWithRetryOptions {
    url: string;
    request: NextRequest;
    headers?: Record<string, string>;
}

const MAX_ATTEMPTS = 5;
const TIMEOUT_MS = 30000;

class RetryableProxyError extends Error {}

export async function fetchWithRetry({ url, request, headers = {} }: FetchWithRetryOptions): Promise<Response> {
    const userAgents = [
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:120.0) Gecko/20100101 Firefox/120.0'
    ];
    const randomUA = userAgents[Math.floor(Math.random() * userAgents.length)];
    const videoUrl = new URL(url);
    const referer = request.nextUrl.searchParams.get('referer') || `${videoUrl.protocol}//${videoUrl.hostname}`;
    const forwardedIP = request.nextUrl.searchParams.get('ip') || '202.108.22.5';

    let attempt = 0;
    let response: Response | null = null;

    await withRetry(async () => {
        attempt += 1;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

        try {
            const current = await fetch(url, {
                headers: {
                    ...headers,
                    'User-Agent': randomUA,
                    'Accept': '*/*',
                    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
                    'Accept-Encoding': 'gzip, deflate, br',
                    'Connection': 'keep-alive',
                    'X-Forwarded-For': forwardedIP,
                    'Client-IP': forwardedIP,
                    'Referer': referer,
                    'Origin': `${videoUrl.protocol}//${videoUrl.hostname}`,
                    'Sec-Fetch-Dest': 'empty',
                    'Sec-Fetch-Mode': 'cors',
                    'Sec-Fetch-Site': 'cross-site',
                },
                signal: controller.signal,
            });
            response = current;

            if (current.status === 503 && attempt < MAX_ATTEMPTS) {
                throw new RetryableProxyError(`503 on attempt ${attempt}`);
            }
            return current;
        } finally {
            clearTimeout(timeoutId);
        }
    }, {
        retries: MAX_ATTEMPTS - 1,
        delay: retryIndex => 100 * 2 ** retryIndex,
        shouldRetry: () => true,
    });

    if (!response) {
        throw new Error(`Failed after ${MAX_ATTEMPTS} attempts`);
    }
    return response;
}
