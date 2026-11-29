import test from 'node:test';
import assert from 'node:assert/strict';
import type { VideoSource } from '@/lib/types';
import {
  buildSearchHref,
  getScrollPositionKey,
  getSearchPath,
  mergeEnabledSources,
  resolveSortOption,
} from '@/lib/utils/home-search-utils';

const source = (id: string): VideoSource => ({
  id,
  name: id,
  baseUrl: `https://example.com/${id}`,
  searchPath: '',
  detailPath: '',
});

test('search paths and scroll keys follow the active mode', () => {
  assert.equal(getSearchPath(false), '/');
  assert.equal(getSearchPath(true), '/premium');
  assert.equal(buildSearchHref(false, '钢铁侠'), '/?q=%E9%92%A2%E9%93%81%E4%BE%A0');
  assert.equal(buildSearchHref(true, '钢铁侠'), '/premium?q=%E9%92%A2%E9%93%81%E4%BE%A0');
  assert.equal(getScrollPositionKey(false, 'abc'), 'scroll-pos:/?q=abc');
});

test('mergeEnabledSources keeps primary sources first and deduplicates by id', () => {
  const merged = mergeEnabledSources([source('a'), source('b')], [source('b'), source('c')]);
  assert.deepEqual(merged.map(item => item.id), ['a', 'b', 'c']);
});

test('resolveSortOption falls back to default for unknown values', () => {
  assert.equal(resolveSortOption('date-desc'), 'date-desc');
  assert.equal(resolveSortOption('unknown'), 'default');
});
