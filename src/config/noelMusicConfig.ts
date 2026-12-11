export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
}

/**
 * Seasonal audio. The single Christmas carol is offered only during December;
 * there is no default track for the rest of the year, so the player renders
 * nothing (and loads no audio) outside the season.
 */
export const noelMusicConfig = {
  enabled: true,
  seasonal: {
    december: {
      id: 'noel-carol',
      title: 'Khúc Ca Mùa Đông',
      artist: 'Thư viện Lịch sử Việt Nam',
      src: '/audio/christmas-carol.m4a',
    } as MusicTrack,
  },
  playback: {
    autoplay: true,
    autoplayDelayMs: 1200,
    loop: true,
  },
};

export function resolveNoelTrack(isDecember: boolean): MusicTrack | null {
  if (!noelMusicConfig.enabled) return null;
  if (isDecember) return noelMusicConfig.seasonal.december;
  return null;
}
