export interface PlayerControlFlagsInput {
  isPiPSupported: boolean;
  isAirPlaySupported: boolean;
  isCastAvailable: boolean;
  isWebFullscreen: boolean;
  isNativeFullscreen: boolean;
}

export interface PlayerControlFlags {
  showPictureInPicture: boolean;
  showAirPlay: boolean;
  showCast: boolean;
  showWebFullscreen: boolean;
  showNativeFullscreen: boolean;
  webFullscreenLabel: string;
  webFullscreenTitle: string;
  nativeFullscreenLabel: string;
  nativeFullscreenTitle: string;
}

export function getPlayerControlFlags(input: PlayerControlFlagsInput): PlayerControlFlags {
  return {
    showPictureInPicture: input.isPiPSupported,
    showAirPlay: input.isAirPlaySupported,
    showCast: input.isCastAvailable,
    showWebFullscreen: true,
    showNativeFullscreen: true,
    webFullscreenLabel: input.isWebFullscreen ? '退出网页全屏' : '网页全屏',
    webFullscreenTitle: input.isWebFullscreen ? '退出网页全屏 (W)' : '网页全屏 (W)',
    nativeFullscreenLabel: input.isNativeFullscreen ? '退出系统全屏' : '系统全屏',
    nativeFullscreenTitle: input.isNativeFullscreen ? '退出系统全屏 (F)' : '系统全屏 (F)',
  };
}
