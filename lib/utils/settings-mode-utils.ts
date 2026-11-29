export function clampDanmakuOpacity(value: number): number {
  return Math.max(0.1, Math.min(1, value));
}
