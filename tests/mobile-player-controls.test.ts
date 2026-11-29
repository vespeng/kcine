import test from 'node:test';
import assert from 'node:assert/strict';
import { getPlayerControlFlags } from '@/lib/ui/player-controls';

const baseInput = {
  isPiPSupported: false,
  isAirPlaySupported: false,
  isCastAvailable: false,
  isWebFullscreen: false,
  isNativeFullscreen: false,
};

test('both fullscreen actions stay available when optional controls are hidden', () => {
  const flags = getPlayerControlFlags(baseInput);

  assert.equal(flags.showPictureInPicture, false);
  assert.equal(flags.showAirPlay, false);
  assert.equal(flags.showCast, false);
  assert.equal(flags.showWebFullscreen, true);
  assert.equal(flags.showNativeFullscreen, true);
});

test('optional controls follow capability flags', () => {
  const flags = getPlayerControlFlags({
    ...baseInput,
    isPiPSupported: true,
    isAirPlaySupported: true,
    isCastAvailable: true,
  });

  assert.equal(flags.showPictureInPicture, true);
  assert.equal(flags.showAirPlay, true);
  assert.equal(flags.showCast, true);
});

test('fullscreen labels reflect the active state', () => {
  const flags = getPlayerControlFlags({
    ...baseInput,
    isWebFullscreen: true,
    isNativeFullscreen: true,
  });

  assert.equal(flags.webFullscreenLabel, '退出网页全屏');
  assert.equal(flags.webFullscreenTitle, '退出网页全屏 (W)');
  assert.equal(flags.nativeFullscreenLabel, '退出系统全屏');
  assert.equal(flags.nativeFullscreenTitle, '退出系统全屏 (F)');
});
