import test from 'node:test';
import assert from 'node:assert/strict';
import { removeKeysByPrefixes } from '@/lib/utils/storage-keys';

function createStorage(entries: Record<string, string>): Storage {
  const values = new Map(Object.entries(entries));
  return {
    get length() { return values.size; },
    key: (index: number) => Array.from(values.keys())[index] ?? null,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); },
    clear: () => values.clear(),
  };
}

test('removeKeysByPrefixes removes exact, profiled and legacy-prefixed keys', () => {
  const storage = createStorage({
    'kcine-search-history': 'a',
    'kcine-search-history-p-1': 'b',
    'kcine-premium-search-history-p-1': 'c',
    'kcine-search-cache': 'keep',
  });

  removeKeysByPrefixes(storage, ['kcine-search-history', 'kcine-premium-search-history']);

  assert.equal(storage.getItem('kcine-search-history'), null);
  assert.equal(storage.getItem('kcine-search-history-p-1'), null);
  assert.equal(storage.getItem('kcine-premium-search-history-p-1'), null);
  assert.equal(storage.getItem('kcine-search-cache'), 'keep');
});
