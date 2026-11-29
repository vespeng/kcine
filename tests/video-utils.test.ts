import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTitleText } from '@/lib/utils/video';

test('normalizeTitleText converts traditional characters and collapses whitespace', () => {
  assert.equal(normalizeTitleText('  決戰   SKY  '), '决战sky');
  assert.equal(normalizeTitleText('[HD] 天下第一'), '[hd]天下第一');
});
