import { createContext, useCallback, useContext, useEffect, useMemo, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { useReducedMotionPref } from './useMedia';

/** Height of the bar at the top, so a heading is not hidden under it. */
const BAR = 64;

type ScrollApi = {
  /** Glides to a section ('#projects') or to a height in pixels. */
  scrollTo: (target: string | number, opts?: { immediate?: boolean }) => void;
  /** Moves there at once, for changing pages. */
  jump: (top: number) => void;
  lock: () => void;
  unlock: () => void;
};

const ScrollCtx = createContext<ScrollApi | null>(null);

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPref();
  const lenisRef = useRef<Lenis | null>(null);
  const locks = useRef(0);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ duration: 1, smoothWheel: true, easing: (t) => 1 - Math.pow(1 - t, 4) });
    lenisRef.current = lenis;
    if (locks.current > 0) lenis.stop();
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  const jump = useCallback((top: number) => {
    lenisRef.current?.resize();
    window.scrollTo({ top, behavior: 'instant' });
    lenisRef.current?.scrollTo(top, { immediate: true, force: true });
  }, []);

  const scrollTo = useCallback<ScrollApi['scrollTo']>(
    (target, { immediate } = {}) => {
      let top = target as number;
      if (typeof target === 'string') {
        const el = document.querySelector<HTMLElement>(target);
        if (!el) return;
        top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - BAR);
      }
      if (immediate) jump(top);
      else if (lenisRef.current) lenisRef.current.scrollTo(top, { duration: 1.2 });
      else window.scrollTo({ top });
    },
    [jump],
  );

  const lock = useCallback(() => {
    locks.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = 'hidden';
  }, []);

  const unlock = useCallback(() => {
    locks.current = Math.max(0, locks.current - 1);
    if (locks.current > 0) return;
    lenisRef.current?.start();
    document.documentElement.style.overflow = '';
  }, []);

  const api = useMemo(() => ({ scrollTo, jump, lock, unlock }), [scrollTo, jump, lock, unlock]);
  return <ScrollCtx.Provider value={api}>{children}</ScrollCtx.Provider>;
}

export function useSmoothScroll() {
  const ctx = useContext(ScrollCtx);
  if (!ctx) throw new Error('useSmoothScroll must be used inside SmoothScrollProvider');
  return ctx;
}

/** Holds the page still while something covers it. */
export function useScrollLock(active: boolean) {
  const { lock, unlock } = useSmoothScroll();
  useEffect(() => {
    if (!active) return;
    lock();
    return unlock;
  }, [active, lock, unlock]);
}
