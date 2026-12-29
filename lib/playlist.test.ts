import { describe, expect, it } from 'vitest';

import { tracks } from './playlist';

describe("Fool's Spring playlist", () => {
  it('keeps all twelve audio files in the intended listening order', () => {
    expect(tracks).toHaveLength(12);
    expect(tracks.map((track) => track.title)).toEqual([
      'Future Me Hates Me',
      'Crush',
      'Simulation Swarm',
      'Ankles',
      'Cool',
      'Not Strong Enough',
      'Camera',
      'Pharmacist',
      'Pristine',
      'Head Alone',
      'Right Back to It',
      'Kyoto',
    ]);
  });

  it('provides a browser-safe local MP3 URL for every track', () => {
    for (const track of tracks) {
      expect(track.src).toMatch(/^\/audio\/\d{2}-[a-z0-9-]+\.mp3$/);
    }
  });
});
