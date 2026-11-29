import test from 'node:test';
import assert from 'node:assert/strict';
import { getCopyUrl, getProxyUrl } from '@/components/player/utils/urlUtils';
import {
  buildIPTVPlaylistProxyUrl,
  buildIPTVStreamProxyUrl,
  buildProxyUrl,
  unwrapProxyUrl,
} from '@/lib/utils/proxy-utils';

test('getProxyUrl wraps a source url without a browser origin', () => {
  assert.equal(getProxyUrl(''), '');
  assert.equal(
    getProxyUrl('https://cdn.example.com/a.m3u8'),
    '/api/proxy?url=https%3A%2F%2Fcdn.example.com%2Fa.m3u8',
  );
});

test('getProxyUrl keeps an already proxied url unchanged', () => {
  const proxied = '/api/proxy?url=https%3A%2F%2Fcdn.example.com%2Fa.m3u8';
  assert.equal(getProxyUrl(proxied), proxied);
});

test('getCopyUrl restores the original url from a proxy url', () => {
  const proxied = '/api/proxy?url=https%3A%2F%2Fcdn.example.com%2Fa.m3u8';
  assert.equal(getCopyUrl(proxied, 'original'), 'https://cdn.example.com/a.m3u8');
  assert.equal(getCopyUrl('https://cdn.example.com/a.m3u8', 'original'), 'https://cdn.example.com/a.m3u8');
});

test('proxy builders keep their endpoint semantics', () => {
  const source = 'https://cdn.example.com/a.m3u8';
  const encoded = 'https%3A%2F%2Fcdn.example.com%2Fa.m3u8';

  assert.equal(buildProxyUrl(source), `/api/proxy?url=${encoded}`);
  assert.equal(
    buildProxyUrl(source, 'https://kcine.test', { retry: '2' }),
    `https://kcine.test/api/proxy?url=${encoded}&retry=2`,
  );
  assert.equal(buildIPTVPlaylistProxyUrl(source, 'UA'), `/api/iptv?url=${encoded}&ua=UA`);
  assert.equal(
    buildIPTVStreamProxyUrl(source, 'UA', 'https://example.com/'),
    `/api/iptv/stream?url=${encoded}&ua=UA&referer=https%3A%2F%2Fexample.com%2F`,
  );
});

test('unwrapProxyUrl handles both proxy forms and plain urls', () => {
  const source = 'https://cdn.example.com/a.m3u8';
  const encoded = 'https%3A%2F%2Fcdn.example.com%2Fa.m3u8';

  assert.equal(unwrapProxyUrl(`/api/proxy?url=${encoded}`), source);
  assert.equal(unwrapProxyUrl(`proxy://ext?url=${encoded}`), source);
  assert.equal(unwrapProxyUrl(`  ${source}  `), source);
});
