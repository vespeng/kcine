import { useState, useEffect } from 'react';
import { getResolutionLabel } from '@/lib/player/resolution-probe-utils';

export interface VideoResolutionInfo {
  width: number;
  height: number;
  label: string;
  color: string;
}

/**
 * Detects the actual video resolution from the <video> element
 * after metadata is loaded.
 */
export function useVideoResolution(videoRef: React.RefObject<HTMLVideoElement | null>): VideoResolutionInfo | null {
  const [resolution, setResolution] = useState<VideoResolutionInfo | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const detectResolution = () => {
      const w = video.videoWidth;
      const h = video.videoHeight;
      if (w > 0 && h > 0) {
        const info = getResolutionLabel(w, h);
        if (info) {
          setResolution({ width: w, height: h, ...info });
        }
      }
    };

    // Detect on loadedmetadata and also on resize (quality change)
    video.addEventListener('loadedmetadata', detectResolution);
    video.addEventListener('resize', detectResolution);

    // Check if already loaded
    if (video.videoWidth > 0 && video.videoHeight > 0) {
      detectResolution();
    }

    return () => {
      video.removeEventListener('loadedmetadata', detectResolution);
      video.removeEventListener('resize', detectResolution);
    };
  }, [videoRef]);

  return resolution;
}
