import { createContext, useContext } from 'react';

interface WinterState {
  isActive: boolean;
}

export const WinterContext = createContext<WinterState>({ isActive: false });

export function useWinter(): WinterState {
  return useContext(WinterContext);
}

/**
 * Centralized Christmas gate for decoration components: true only during
 * December 1-31. Fed by the single provider heartbeat, so decorations
 * unmount themselves at Jan 1 midnight even when the page stays open.
 */
export function useChristmasSeason(): boolean {
  return useContext(WinterContext).isActive;
}
