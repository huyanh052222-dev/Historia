import { useCallback, useEffect, useRef, useState } from 'react';
import type { MusicTrack } from '../config/noelMusicConfig';

interface AudioPlayerOptions {
  autoplay?: boolean;
  autoplayDelayMs?: number;
  loop?: boolean;
}

export interface AudioPlayerState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  error: 'load' | 'play' | null;
  hasTrack: boolean;
  toggle: () => void;
  seek: (seconds: number) => void;
  setVolume: (v: number) => void;
  setMuted: (m: boolean) => void;
  toggleMute: () => void;
}

/**
 * Owns a single HTML5 <audio> element for the given track.
 *
 * - Autoplay only fires from a season-initiated attempt and silently falls
 *   back to starting on the first user gesture if the browser blocks it.
 * - Exactly one element exists at a time; switching tracks tears the old one
 *   down (pause + listener removal) before the new one is created.
 * - Reports real element events (play/pause/timeupdate/ended/error) so UI
 *   state stays in sync with actual audio.
 */
export function useAudioPlayer(
  track: MusicTrack | null,
  options: AudioPlayerOptions = {}
): AudioPlayerState {
  const { autoplay = false, autoplayDelayMs = 1000, loop = false } = options;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [muted, setMuted] = useState(false);
  // 'load' -> file missing / undecodable: the player should hide itself.
  // 'play' -> browser blocked playback: keep UI, let user retry.
  const [error, setError] = useState<'load' | 'play' | null>(null);

  const src = track?.src ?? null;

  useEffect(() => {
    if (!src) return undefined;

    const audio = new Audio();
    audioRef.current = audio;
    audio.preload = 'metadata';
    audio.loop = loop;
    audio.volume = volume;
    audio.muted = muted;
    audio.src = src;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onDuration = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    const onPlay = () => {
      setIsPlaying(true);
      setError(null);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);
    const onError = () => setError('load');

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('durationchange', onDuration);
    audio.addEventListener('loadedmetadata', onDuration);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    let startTimer = 0;
    let gestureRetry: (() => void) | null = null;
    if (autoplay) {
      const stopRetry = () => {
        if (gestureRetry) {
          document.removeEventListener('pointerdown', gestureRetry);
          document.removeEventListener('keydown', gestureRetry);
        }
      };
      // Browsers may reject autoplay without a user gesture; in that case
      // the very first interaction starts playback instead.
      const tryPlay = () => {
        const attempt = audio.play();
        if (attempt && typeof attempt.catch === 'function') {
          attempt.catch(() => {
            gestureRetry = () => {
              stopRetry();
              const retry = audio.play();
              if (retry && typeof retry.catch === 'function') retry.catch(() => {});
            };
            document.addEventListener('pointerdown', gestureRetry);
            document.addEventListener('keydown', gestureRetry);
          });
        }
      };
      startTimer = window.setTimeout(tryPlay, autoplayDelayMs);
    }

    return () => {
      if (startTimer) window.clearTimeout(startTimer);
      if (gestureRetry) {
        document.removeEventListener('pointerdown', gestureRetry);
        document.removeEventListener('keydown', gestureRetry);
      }
      audio.pause();
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('durationchange', onDuration);
      audio.removeEventListener('loadedmetadata', onDuration);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audio.src = '';
      if (audioRef.current === audio) audioRef.current = null;
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      setError(null);
    };
    // volume/muted are applied on creation and kept in sync by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, autoplay, autoplayDelayMs, loop]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || error === 'load') return;
    if (audio.paused) {
      const attempt = audio.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(() => setError('play'));
      }
    } else {
      audio.pause();
    }
  }, [error]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const t = Math.min(Math.max(seconds, 0), audio.duration);
    audio.currentTime = t;
    setCurrentTime(t);
  }, []);

  return {
    isPlaying,
    currentTime,
    duration,
    volume,
    muted,
    error,
    hasTrack: Boolean(src),
    toggle,
    seek,
    setVolume,
    setMuted,
    toggleMute: () => setMuted((m) => !m),
  };
}

export default useAudioPlayer;
