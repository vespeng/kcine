import assert from 'node:assert/strict';
import test from 'node:test';
import {
  playerSettingsEqual,
  type PlayerSettingsSnapshot,
} from '@/lib/player/settings-snapshot';

const base: PlayerSettingsSnapshot = {
  autoNextEpisode: true,
  autoSkipIntro: false,
  skipIntroSeconds: 90,
  autoSkipOutro: false,
  skipOutroSeconds: 90,
  showModeIndicator: true,
  adFilter: true,
  adFilterMode: 'heuristic',
  adKeywords: ['ad'],
  fullscreenType: 'auto',
  proxyMode: 'retry',
  danmakuEnabled: true,
  danmakuApiUrl: '',
  danmakuOpacity: 0.8,
  danmakuFontSize: 20,
  danmakuDisplayArea: 0.5,
};

test('identical player settings snapshots are equal', () => {
  assert.equal(playerSettingsEqual(base, { ...base }), true);
});

test('player-core field changes break equality', () => {
  assert.equal(playerSettingsEqual(base, { ...base, adFilterMode: 'aggressive' }), false);
  assert.equal(playerSettingsEqual(base, { ...base, danmakuOpacity: 0.5 }), false);
});

test('non-player fields do not affect snapshot equality', () => {
  const afterReverseToggle = { ...base };
  assert.equal(playerSettingsEqual(base, afterReverseToggle), true);
});
