import test from 'node:test';
import assert from 'node:assert/strict';
import { formatTime } from '@/lib/utils/format-utils';

test('formatTime renders minute and second values', () => {
  assert.equal(formatTime(0), '0:00');
  assert.equal(formatTime(5), '0:05');
  assert.equal(formatTime(65), '1:05');
  assert.equal(formatTime(3599), '59:59');
});

test('formatTime renders hour-prefixed values', () => {
  assert.equal(formatTime(3600), '1:00:00');
  assert.equal(formatTime(3661), '1:01:01');
});

test('formatTime normalizes invalid values', () => {
  assert.equal(formatTime(-1), '0:00');
  assert.equal(formatTime(Number.NaN), '0:00');
  assert.equal(formatTime(Number.POSITIVE_INFINITY), '0:00');
});
