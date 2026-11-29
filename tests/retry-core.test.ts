import test from 'node:test';
import assert from 'node:assert/strict';
import { withRetry } from '@/lib/api/retry-core';

test('withRetry retries transient failures up to the configured limit', async () => {
  let attempts = 0;
  const result = await withRetry(async () => {
    attempts += 1;
    if (attempts < 3) throw new Error('temporary');
    return 'ok';
  }, { retries: 3, delay: () => 0 });

  assert.equal(result, 'ok');
  assert.equal(attempts, 3);
});

test('withRetry does not retry abort errors', async () => {
  let attempts = 0;
  const abortError = Object.assign(new Error('aborted'), { name: 'AbortError' });

  await assert.rejects(
    withRetry(async () => {
      attempts += 1;
      throw abortError;
    }, { retries: 3, delay: () => 0 }),
    abortError,
  );
  assert.equal(attempts, 1);
});

test('withRetry respects shouldRetry', async () => {
  let attempts = 0;
  const error = new Error('permanent');

  await assert.rejects(
    withRetry(async () => {
      attempts += 1;
      throw error;
    }, { retries: 3, delay: () => 0, shouldRetry: () => false }),
    error,
  );
  assert.equal(attempts, 1);
});
