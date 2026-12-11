import { useEffect, useState } from 'react';

// December, 0-indexed. The whole seasonal layer keys off this single gate so
// every decoration flips on Dec 1 and back off at Jan 1 midnight.
const WINTER_MONTH = 11;

export function isChristmasSeason(now: Date = new Date()): boolean {
  return (
    now.getMonth() === WINTER_MONTH &&
    now.getDate() >= 1 &&
    now.getDate() <= 31
  );
}

export function isWinterSeason(now: Date = new Date()): boolean {
  return isChristmasSeason(now);
}

function msUntilNextLocalMidnight(now: Date = new Date()): number {
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return Math.max(next.getTime() - now.getTime(), 0) + 60_000;
}

/**
 * Live December flag. Re-checks at each local midnight (plus on focus / tab
 * visibility) so decorations unmount themselves the moment the season ends,
 * even if the page stays open across the boundary.
 */
export function useWinterSeason(): boolean {
  const [isActive, setIsActive] = useState(() => isWinterSeason());

  useEffect(() => {
    let timerId = 0;
    const recheck = () => {
      const next = isWinterSeason();
      setIsActive(next);
      if (next === isActive) {
        timerId = window.setTimeout(recheck, msUntilNextLocalMidnight());
      }
    };
    timerId = window.setTimeout(recheck, msUntilNextLocalMidnight());

    const onWake = () => recheck();
    window.addEventListener('focus', onWake);
    document.addEventListener('visibilitychange', onWake);

    return () => {
      window.clearTimeout(timerId);
      window.removeEventListener('focus', onWake);
      document.removeEventListener('visibilitychange', onWake);
    };
  }, [isActive]);

  return isActive;
}

export default useWinterSeason;
