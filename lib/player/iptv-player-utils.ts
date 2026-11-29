import type Hls from 'hls.js';

export const HLS_LIVE_CONFIG: Partial<Hls['config']> = {
  enableWorker: true,
  lowLatencyMode: true,
  liveDurationInfinity: true,
  manifestLoadingTimeOut: 10000,
  manifestLoadingMaxRetry: 3,
  levelLoadingTimeOut: 10000,
  fragLoadingTimeOut: 20000,
  preferManagedMediaSource: false,
};

export const LOADING_TIMEOUT_MS = 30000;
export const MAX_VISIBLE_ROUTES = 3;

export function getSeekRange(video: HTMLVideoElement): { start: number; end: number; duration: number } | null {
  if (video.seekable.length > 0) {
    const start = video.seekable.start(0);
    const end = video.seekable.end(video.seekable.length - 1);
    if (isFinite(start) && isFinite(end) && end > start) {
      return { start, end, duration: end - start };
    }
  }

  if (isFinite(video.duration) && video.duration > 0) {
    return { start: 0, end: video.duration, duration: video.duration };
  }

  return null;
}

export function filterHEVCLevels(hlsInstance: Hls): void {
  if (!hlsInstance.levels || hlsInstance.levels.length <= 1) return;
  const h264Levels = hlsInstance.levels
    .map((level, index) => ({ level, index }))
    .filter(({ level }) => {
      const codec = level.videoCodec?.toLowerCase() || '';
      return !codec.includes('hev') && !codec.includes('h265') && !codec.includes('hvc');
    });
  if (h264Levels.length > 0 && h264Levels.length < hlsInstance.levels.length) {
    console.info('[IPTV] Filtering HEVC levels, using H.264 only for compatibility');
    hlsInstance.currentLevel = h264Levels[0].index;
  }
}
