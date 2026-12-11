import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { useWinterSeason } from '../../utils/noelSeason';
import { SnowfallLayer } from './SnowfallLayer';
import { WinterContext } from './noelContext';
import './noel.css';

/**
 * Single owner of the seasonal Noel layer: flips html[data-noel='on'] (which
 * gates every accumulated-snow style), mounts the falling-snow canvas, and
 * exposes the flag for components that want custom decorations. Renders its
 * children untouched outside December.
 */
export function NoelEffectProvider({ children }: { children: ReactNode }) {
  const isActive = useWinterSeason();

  useEffect(() => {
    const root = document.documentElement;
    if (isActive) root.setAttribute('data-noel', 'on');
    else root.removeAttribute('data-noel');
    return () => root.removeAttribute('data-noel');
  }, [isActive]);

  return (
    <WinterContext.Provider value={{ isActive }}>
      {children}
      {isActive && <SnowfallLayer />}
    </WinterContext.Provider>
  );
}

export default NoelEffectProvider;
