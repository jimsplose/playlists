import { describe, expect, it } from 'vitest';

import { formatTime, getAdjacentTrackIndex } from './player-utils';

describe('formatTime', () => {
  it('formats elapsed seconds as minutes and zero-padded seconds', () => {
    expect(formatTime(0)).toBe('0:00');
    expect(formatTime(65)).toBe('1:05');
    expect(formatTime(3599)).toBe('59:59');
  });

  it('returns a stable placeholder for invalid media durations', () => {
    expect(formatTime(Number.NaN)).toBe('0:00');
    expect(formatTime(Number.POSITIVE_INFINITY)).toBe('0:00');
  });
});

describe('getAdjacentTrackIndex', () => {
  it('wraps forward from the final track to the first', () => {
    expect(getAdjacentTrackIndex(11, 1, 12)).toBe(0);
  });

  it('wraps backward from the first track to the final track', () => {
    expect(getAdjacentTrackIndex(0, -1, 12)).toBe(11);
  });

  it('does not produce an invalid index for an empty playlist', () => {
    expect(getAdjacentTrackIndex(0, 1, 0)).toBe(0);
  });
});
