import { useState } from 'react';
import type { CSSProperties } from 'react';
import { NowPlaying } from './NowPlaying';
import { formatTime } from './formatTime';
import {
  CloseIcon,
  MusicNoteIcon,
  PauseIcon,
  PlayIcon,
  VolumeIcon,
  VolumeMuteIcon,
} from './icons';
import type { MusicTrack } from '../../config/noelMusicConfig';
import type { AudioPlayerState } from '../../hooks/useAudioPlayer';

interface Props {
  track: MusicTrack;
  player: AudioPlayerState;
}

export function MobileMusicPlayer({ track, player }: Props) {
  const [open, setOpen] = useState(false);
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    muted,
    toggle,
    seek,
    setVolume,
    toggleMute,
  } = player;

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="noel-player music-player music-player--mobile"
      data-open={open ? 'true' : 'false'}
    >
      <button
        type="button"
        className="music-fab"
        onClick={() => setOpen(true)}
        aria-label={isPlaying ? 'Mở hộp nhạc — đang phát' : 'Mở hộp nhạc'}
        aria-expanded={open}
      >
        {isPlaying ? <PauseIcon /> : <MusicNoteIcon />}
      </button>

      <div
        className="music-sheet"
        role="region"
        aria-label="Hộp nhạc Giáng sinh"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="music-sheet__head">
          <div>
            <p className="music-player__eyebrow">Hộp Nhạc Noel</p>
            <p className="music-player__title">{track.title}</p>
          </div>
          <button
            type="button"
            className="music-sheet__close"
            onClick={() => setOpen(false)}
            aria-label="Đóng hộp nhạc"
            tabIndex={open ? 0 : -1}
          >
            <CloseIcon />
          </button>
        </div>

        <div className="music-sheet__body">
          <button
            type="button"
            className="music-player__toggle"
            onClick={toggle}
            aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
            tabIndex={open ? 0 : -1}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>

          <div className="music-player__body">
            <div className="music-player__row">
              <input
                type="range"
                className="music-range music-range--progress"
                min={0}
                max={duration || 0}
                step={0.1}
                value={Math.min(currentTime, duration || 0)}
                onChange={(e) => seek(Number(e.target.value))}
                style={{ '--fill': `${pct}%` } as CSSProperties}
                aria-label="Vị trí phát"
                tabIndex={open ? 0 : -1}
              />
              <span className="music-player__time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <div className="music-player__row music-player__row--volume">
              <button
                type="button"
                className="music-player__mute"
                onClick={toggleMute}
                aria-label={muted || volume === 0 ? 'Bật tiếng' : 'Tắt tiếng'}
                tabIndex={open ? 0 : -1}
              >
                {muted || volume === 0 ? <VolumeMuteIcon /> : <VolumeIcon />}
              </button>
              <input
                type="range"
                className="music-range music-range--volume"
                min={0}
                max={1}
                step={0.01}
                value={muted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                style={{ '--fill': `${(muted ? 0 : volume) * 100}%` } as CSSProperties}
                aria-label="Âm lượng"
                tabIndex={open ? 0 : -1}
              />
            </div>
            <NowPlaying isPlaying={isPlaying} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MobileMusicPlayer;
