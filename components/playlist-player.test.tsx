// @vitest-environment jsdom

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { PlaylistSite } from './playlist-site';

describe('playlist player timing', () => {
  it('recovers duration when media timing arrives after the initial metadata event', () => {
    const { container } = render(<PlaylistSite localAudio />);
    const audio = container.querySelector('audio');

    expect(audio).not.toBeNull();
    Object.defineProperties(audio, {
      currentTime: { configurable: true, value: 178 },
      duration: { configurable: true, value: 268 },
    });

    fireEvent.timeUpdate(audio!);
    fireEvent.durationChange(audio!);
    fireEvent.resize(window);

    expect(screen.queryByText('2:58')).not.toBeNull();
    expect(screen.queryByText('4:28')).not.toBeNull();

    const slider = screen.getByRole('slider', {
      name: 'Track position',
    }) as HTMLInputElement;
    expect(slider.value).toBe('178');
    expect(slider.max).toBe('268');
  });
});
