import React from 'react';
import { Icons } from '@/components/ui/Icon';
import { getPlayerControlFlags } from '@/lib/ui/player-controls';



interface DesktopRightControlsProps {
    isNativeFullscreen: boolean;
    isWebFullscreen: boolean;
    isPiPSupported: boolean;
    isAirPlaySupported: boolean;
    isCastAvailable: boolean;
    onToggleNativeFullscreen: () => void;
    onToggleWebFullscreen: () => void;
    onTogglePictureInPicture: () => void;
    onShowAirPlayMenu: () => void;
    onShowCastMenu: () => void;
}

export function DesktopRightControls({
    isNativeFullscreen,
    isWebFullscreen,
    isPiPSupported,
    isAirPlaySupported,
    isCastAvailable,
    onToggleNativeFullscreen,
    onToggleWebFullscreen,
    onTogglePictureInPicture,
    onShowAirPlayMenu,
    onShowCastMenu
}: DesktopRightControlsProps) {
    const flags = getPlayerControlFlags({
        isPiPSupported,
        isAirPlaySupported,
        isCastAvailable,
        isWebFullscreen,
        isNativeFullscreen,
    });

    return (
        <div className="player-controls-right relative z-50 flex shrink-0 items-center gap-3">
            {/* Picture-in-Picture */}
            {
                flags.showPictureInPicture && (
                    <button
                        onClick={onTogglePictureInPicture}
                        className="relative z-50 flex items-center justify-center min-w-10 h-10 bg-control border border-control rounded-control text-white transition-all duration-200 select-none touch-manipulation hover:bg-control-hover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/50 shrink-0"
                        aria-label="画中画"
                        title="画中画"
                    >
                        <Icons.PictureInPicture size={20} />
                    </button>
                )
            }

            {/* AirPlay */}
            {
                flags.showAirPlay && (
                    <button
                        onClick={onShowAirPlayMenu}
                        className="relative z-50 flex items-center justify-center min-w-10 h-10 bg-control border border-control rounded-control text-white transition-all duration-200 select-none touch-manipulation hover:bg-control-hover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/50 shrink-0"
                        aria-label="隔空播放"
                        title="隔空播放"
                    >
                        <Icons.Airplay size={20} />
                    </button>
                )
            }

            {/* Google Cast */}
            {
                flags.showCast && (
                    <button
                        onClick={onShowCastMenu}
                        className="relative z-50 flex items-center justify-center min-w-10 h-10 bg-control border border-control rounded-control text-white transition-all duration-200 select-none touch-manipulation hover:bg-control-hover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/50 shrink-0"
                        aria-label="投屏"
                        title="投屏"
                    >
                        <Icons.Cast size={20} />
                    </button>
                )
            }

            {/* Web Fullscreen */}
            {flags.showWebFullscreen && (
                <button
                    onClick={onToggleWebFullscreen}
                    className="relative z-50 flex items-center justify-center min-w-10 h-10 bg-control border border-control rounded-control text-white transition-all duration-200 select-none touch-manipulation hover:bg-control-hover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/50 shrink-0"
                    aria-label={flags.webFullscreenLabel}
                    title={flags.webFullscreenTitle}
                >
                    {isWebFullscreen
                        ? <Icons.WebFullscreenExit size={20} className="text-primary" />
                        : <Icons.WebFullscreen size={20} />}
                </button>
            )}

            {/* Native Fullscreen */}
            {flags.showNativeFullscreen && (
                <button
                    onClick={onToggleNativeFullscreen}
                    className="relative z-50 flex items-center justify-center min-w-10 h-10 bg-control border border-control rounded-control text-white transition-all duration-200 select-none touch-manipulation hover:bg-control-hover hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-primary/50 shrink-0"
                    aria-label={flags.nativeFullscreenLabel}
                    title={flags.nativeFullscreenTitle}
                >
                    {isNativeFullscreen ? <Icons.Minimize size={20} /> : <Icons.Maximize size={20} />}
                </button>
            )}
        </div >
    );
}
