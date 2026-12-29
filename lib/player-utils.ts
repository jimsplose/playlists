export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const wholeSeconds = Math.floor(seconds);
  const minutes = Math.floor(wholeSeconds / 60);
  const remainder = wholeSeconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}

export function getAdjacentTrackIndex(
  currentIndex: number,
  direction: -1 | 1,
  trackCount: number,
): number {
  if (trackCount <= 0) return 0;
  return (currentIndex + direction + trackCount) % trackCount;
}
