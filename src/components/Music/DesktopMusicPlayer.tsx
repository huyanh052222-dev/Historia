import { NowPlaying } from './NowPlaying';
import { formatTime } from './formatTime';
import { PauseIcon, PlayIcon, VolumeIcon, VolumeMuteIcon } from './icons';
import type { CSSProperties } from 'react';
import type { MusicTrack } from '../../config/noelMusicConfig';
import type { AudioPlayerState } from '../../hooks/useAudioPlayer';

interface Props {
  track: MusicTrack;
  player: AudioPlayerState;
}

export function DesktopMusicPlayer({ track, player }: Props) {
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
    <aside
      className="noel-player music-player music-player--desktop"
      aria-label="Hộp nhạc Giáng sinh"
    >
      <button
        type="button"
        className="music-player__toggle"
        onClick={toggle}
        aria-label={isPlaying ? 'Tạm dừng nhạc' : 'Phát nhạc'}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>

      <div className="music-player__body">
        <div className="music-player__head">
          <p className="music-player__eyebrow">Hộp Nhạc Noel</p>
          <p className="music-player__title">{track.title}</p>
        </div>
        <div className="music-player__head">
          <span className="music-player__artist">{track.artist}</span>
          <NowPlaying isPlaying={isPlaying} />
        </div>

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
            aria-valuetext={`${formatTime(currentTime)} / ${formatTime(duration)}`}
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
          />
        </div>
      </div>
    </aside>
  );
}

export default DesktopMusicPlayer;
