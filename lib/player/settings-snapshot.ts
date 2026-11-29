import type { AdFilterMode } from '@/lib/store/settings-store';

export interface PlayerSettingsSnapshot {
  autoNextEpisode: boolean;
  autoSkipIntro: boolean;
  skipIntroSeconds: number;
  autoSkipOutro: boolean;
  skipOutroSeconds: number;
  showModeIndicator: boolean;
  adFilter: boolean;
  adFilterMode: AdFilterMode;
  adKeywords: string[];
  fullscreenType: 'auto' | 'native' | 'window';
  proxyMode: 'retry' | 'none' | 'always';
  danmakuEnabled: boolean;
  danmakuApiUrl: string;
  danmakuOpacity: number;
  danmakuFontSize: number;
  danmakuDisplayArea: number;
}

export function playerSettingsEqual(a: PlayerSettingsSnapshot, b: PlayerSettingsSnapshot): boolean {
  return (
    a.autoNextEpisode === b.autoNextEpisode &&
    a.autoSkipIntro === b.autoSkipIntro &&
    a.skipIntroSeconds === b.skipIntroSeconds &&
    a.autoSkipOutro === b.autoSkipOutro &&
    a.skipOutroSeconds === b.skipOutroSeconds &&
    a.showModeIndicator === b.showModeIndicator &&
    a.adFilter === b.adFilter &&
    a.adFilterMode === b.adFilterMode &&
    a.adKeywords === b.adKeywords &&
    a.fullscreenType === b.fullscreenType &&
    a.proxyMode === b.proxyMode &&
    a.danmakuEnabled === b.danmakuEnabled &&
    a.danmakuApiUrl === b.danmakuApiUrl &&
    a.danmakuOpacity === b.danmakuOpacity &&
    a.danmakuFontSize === b.danmakuFontSize &&
    a.danmakuDisplayArea === b.danmakuDisplayArea
  );
}
