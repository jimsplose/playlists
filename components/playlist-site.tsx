'use client';

import { FileText, Pause, Play, SkipBack, SkipForward } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatTime, getAdjacentTrackIndex } from '../lib/player-utils';
import { tracks } from '../lib/playlist';
import { ZoomableImage } from './zoomable-image';

const playlistUrl =
  'https://music.apple.com/au/playlist/fools-spring/pl.u-EdAVvgYtXpv6a';

export function PlaylistSite({ localAudio = false }: { localAudio?: boolean }) {
  const audio = useRef<HTMLAudioElement>(null);
  const playAfterTrackChange = useRef(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackError, setPlaybackError] = useState(false);
  const track = tracks[trackIndex];

  useEffect(() => {
    if (playAfterTrackChange.current && audio.current) {
      playAfterTrackChange.current = false;
      void audio.current.play().catch(() => {
        setPlaying(false);
        setPlaybackError(true);
      });
    }
  }, [trackIndex]);

  function changeTrack(index: number, shouldPlay: boolean) {
    const player = audio.current;
    if (!player) return;

    setPlaybackError(false);
    if (index === trackIndex) {
      if (shouldPlay) {
        player.currentTime = 0;
        setElapsed(0);
        void player.play().catch(() => setPlaybackError(true));
      }
      return;
    }

    playAfterTrackChange.current = shouldPlay;
    setPlaying(false);
    setElapsed(0);
    setDuration(0);
    setTrackIndex(index);
  }

  function moveTrack(direction: -1 | 1, shouldPlay = playing) {
    changeTrack(
      getAdjacentTrackIndex(trackIndex, direction, tracks.length),
      shouldPlay,
    );
  }

  function updateTiming(player: HTMLAudioElement) {
    setElapsed(player.currentTime);
    if (Number.isFinite(player.duration) && player.duration > 0) {
      setDuration(player.duration);
    }
  }

  function togglePlayback() {
    const player = audio.current;
    if (!player) return;

    if (player.paused) {
      setPlaybackError(false);
      void player.play().catch(() => setPlaybackError(true));
    } else {
      player.pause();
    }
  }

  return (
    <main className="playlist-page">
      <section className="hero-zone">
        <picture className="zone-texture hero-texture">
          <source
            media="(min-width: 760px)"
            srcSet="/artwork/hero-texture-desktop.png"
          />
          <img src="/artwork/hero-texture-mobile.png" alt="" />
        </picture>
        <div className="page-shell">
          <header className="hero">
            <figure className="hero-art">
              <ZoomableImage
                className="cover-trigger"
                imageClassName="cover-photo"
                src="/artwork/fools-spring-front-mockup.png"
                width={1254}
                height={1254}
                alt="Fool's Spring CD in a clear jewel case on a sunlit wooden table"
              />
              <figcaption>
                With apologies to <a href="https://oslodavis.com">Oslo</a>
              </figcaption>
            </figure>
            <div className="hero-copy">
              <h1>Fool&apos;s Spring</h1>
              <p className="intro">
                Twelve songs for windows down, late blooming jasmine, kitchen
                renovations, and weather that may change its mind.
              </p>
              {localAudio ? (
                <button
                  className="hand-button primary-action"
                  type="button"
                  onClick={() => changeTrack(0, true)}
                >
                  <Play aria-hidden="true" size={19} fill="currentColor" />
                  <span className="button-label">Play all</span>
                </button>
              ) : (
                <a
                  className="hand-button primary-action"
                  href="#streaming-heading"
                >
                  <Play aria-hidden="true" size={19} fill="currentColor" />
                  <span className="button-label">Listen on Apple Music</span>
                </a>
              )}
            </div>
          </header>
        </div>
      </section>

      {localAudio && (
        <div className="sticky-player-wrap">
          <section className="player" aria-label="Audio player">
            {/* oxlint-disable-next-line jsx-a11y/media-has-caption -- Hidden playback engine for optional local music. The visible controls and track metadata are above and below it. */}
            <audio
              ref={audio}
              aria-hidden="true"
              src={track.src}
              preload="metadata"
              onTimeUpdate={(event) => updateTiming(event.currentTarget)}
              onLoadedMetadata={(event) => updateTiming(event.currentTarget)}
              onDurationChange={(event) => updateTiming(event.currentTarget)}
              onCanPlay={(event) => updateTiming(event.currentTarget)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => moveTrack(1, true)}
              onError={() => {
                setPlaying(false);
                setPlaybackError(true);
              }}
            />
            <div
              className="now-playing"
              aria-live="polite"
              aria-label={`Now playing: ${track.title} by ${track.artist}`}
            >
              <strong className="now-playing-title">{track.title}</strong>
              <span>{track.artist}</span>
            </div>
            <div className="transport">
              <button
                type="button"
                aria-label="Previous track"
                onClick={() => moveTrack(-1)}
              >
                <SkipBack aria-hidden="true" />
              </button>
              <button
                type="button"
                className="play-button"
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={togglePlayback}
              >
                {playing ? (
                  <Pause aria-hidden="true" fill="currentColor" />
                ) : (
                  <Play aria-hidden="true" fill="currentColor" />
                )}
              </button>
              <button
                type="button"
                aria-label="Next track"
                onClick={() => moveTrack(1)}
              >
                <SkipForward aria-hidden="true" />
              </button>
            </div>
            <div className="timeline">
              <span>{formatTime(elapsed)}</span>
              <input
                aria-label="Track position"
                type="range"
                min={0}
                max={duration}
                step={0.1}
                value={Math.min(elapsed, duration)}
                onChange={(event) => {
                  const position = Number(event.currentTarget.value);
                  if (audio.current) audio.current.currentTime = position;
                  setElapsed(position);
                }}
              />
              <span>{formatTime(duration)}</span>
            </div>
            {playbackError && (
              <p className="player-error" role="alert">
                This track isn&apos;t playing. Try another track or listen on
                Apple Music.
              </p>
            )}
          </section>
        </div>
      )}

      <section className="playlist-zone">
        <div className="page-shell">
          <section className="track-section" aria-labelledby="track-heading">
            <h2 id="track-heading">A track for every Melbourne season</h2>
            <ol className="track-list">
              {tracks.map((item, index) => {
                const selected = index === trackIndex;
                const label = (
                  <>
                    <span className="track-marker" aria-hidden="true">
                      {localAudio && selected && playing
                        ? '♪'
                        : String(index + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <strong className="track-title">{item.title}</strong>
                      <small>{item.artist}</small>
                    </span>
                  </>
                );

                return (
                  <li key={item.src}>
                    {localAudio ? (
                      <button
                        type="button"
                        className={
                          selected ? 'track-entry active' : 'track-entry'
                        }
                        aria-current={selected ? true : undefined}
                        onClick={() => changeTrack(index, true)}
                      >
                        {label}
                        <Play
                          className="track-play"
                          aria-hidden="true"
                          size={16}
                          fill="currentColor"
                        />
                      </button>
                    ) : (
                      <div className="track-entry">{label}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
          <section
            className="streaming-section"
            aria-labelledby="streaming-heading"
          >
            <div className="ink-rule" aria-hidden="true" />
            <h2 id="streaming-heading">Listen on Apple Music</h2>
            <div className="apple-music-embed">
              <iframe
                title="Fool's Spring on Apple Music"
                src={playlistUrl.replace(
                  'https://music.',
                  'https://embed.music.',
                )}
                allow="autoplay *; encrypted-media *;"
                loading="lazy"
              />
            </div>
            <a
              className="streaming-link"
              href={playlistUrl}
              target="_blank"
              rel="noreferrer"
            >
              Open the playlist in Apple Music
            </a>
          </section>
        </div>
      </section>

      <section className="sunset-zone">
        <picture className="zone-texture sunset-texture">
          <source
            media="(min-width: 760px)"
            srcSet="/artwork/sunset-texture-desktop.png"
          />
          <img src="/artwork/sunset-texture-mobile.png" alt="" />
        </picture>
        <div className="page-shell">
          <figure className="rear-divider">
            <ZoomableImage
              className="rear-image-trigger"
              src="/artwork/fools-spring-rear-mockup.png"
              width={1536}
              height={1024}
              alt="Rear Fool's Spring CD artwork in a clear jewel case on a wooden table"
            />
          </figure>
          <div className="ink-rule ink-rule-light" aria-hidden="true" />
          <section className="guide" aria-labelledby="guide-heading">
            <ZoomableImage
              className="guide-preview"
              src="/guide/fools-spring-import-and-sync.png"
              width={1254}
              height={1254}
              alt="Preview of the Fool's Spring import and sync guide"
            />
            <div>
              <h2 id="guide-heading">Import &amp; sync guide</h2>
              <div className="guide-actions">
                <a
                  className="hand-button guide-download"
                  href="/guide/fools-spring-import-and-sync.pdf"
                  download
                >
                  <FileText aria-hidden="true" size={19} />
                  <span className="button-label">Download PDF</span>
                </a>
              </div>
            </div>
          </section>
          <footer>
            <a href="https://jimyencken.com">Made by Jim</a> for a false start
            to Spring.
          </footer>
        </div>
      </section>
    </main>
  );
}
