import { useEffect, useMemo, useState } from 'react';
import { useChristmasSeason } from '../Noel/noelContext';
import { noelMusicConfig, resolveNoelTrack } from '../../config/noelMusicConfig';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { DesktopMusicPlayer } from './DesktopMusicPlayer';
import { MobileMusicPlayer } from './MobileMusicPlayer';
import './noelMusic.css';

const COMPACT_QUERY = '(max-width: 720px)';

function useIsCompact(): boolean {
  const [compact, setCompact] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(COMPACT_QUERY).matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY);
    const onChange = (event: MediaQueryListEvent) => setCompact(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return compact;
}

/**
 * Seasonal Christmas music box, docked at the bottom-left corner. Renders
 * nothing when no track resolves for the current season (i.e. outside
 * December) or when the audio file fails to load.
 */
export function MusicPlayer() {
  const isDecember = useChristmasSeason();
  const track = useMemo(() => resolveNoelTrack(isDecember), [isDecember]);
  const player = useAudioPlayer(track, noelMusicConfig.playback);
  const compact = useIsCompact();

  if (!track || player.error === 'load') return null;

  return compact ? (
    <MobileMusicPlayer track={track} player={player} />
  ) : (
    <DesktopMusicPlayer track={track} player={player} />
  );
}

export default MusicPlayer;
