import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import { projects } from '../data/projects';
import { useScrollLock } from '../hooks/smoothScroll';
import { OutIcon, PauseIcon, PlayIcon } from './Icons';
import { Screen, paint } from './Projects';

const SECONDS = 4.2;
const frames = projects.length + 2; // a title card, the projects, a closing card

/** The whole site in under half a minute: one frame for each project. */
export default function Trailer({ onClose }: { onClose: () => void }) {
  useScrollLock(true);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const played = useRef(0);
  const close = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (to: number) => {
      played.current = 0;
      if (to >= frames) onClose();
      else setAt(Math.max(0, to));
    },
    [onClose],
  );

  // One clock moves the line at the bottom and turns the page, so a pause is exact.
  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      played.current += (now - last) / 1000;
      last = now;
      if (bar.current) bar.current.style.transform = `scaleX(${(at + Math.min(1, played.current / SECONDS)) / frames})`;
      if (played.current >= SECONDS) go(at + 1);
      else raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [at, paused, go]);

  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    close.current?.focus({ preventScroll: true });
    return () => before?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(at + 1);
      if (e.key === 'ArrowLeft') go(at - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [at, go, onClose]);

  const project = projects[at - 1];
  return (
    <div className="trailer" role="dialog" aria-modal="true" aria-label="Trailer">
      {project ? (
        <div key={at} className="frame" style={paint(project)}>
          <h2>{project.title}</h2>
          <p>{project.line}</p>
          <Screen shot={project.cover} eager />
          <a href={project.live} target="_blank" rel="noreferrer">
            {project.live.replace('https://', '')} <OutIcon />
          </a>
        </div>
      ) : (
        <div key={at} className="frame is-title">
          <h2>{at === 0 ? profile.name : 'Now try one'}</h2>
          <p>{at === 0 ? profile.role : 'All four are online. Open one and click around.'}</p>
        </div>
      )}

      <button type="button" className="trailer-side" aria-label="Back" onClick={() => go(at - 1)} />
      <button type="button" className="trailer-side is-next" aria-label="Next" onClick={() => go(at + 1)} />

      <div className="trailer-bar" style={project && paint(project)}>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? <PlayIcon /> : <PauseIcon />} {paused ? 'Play' : 'Pause'}
        </button>
        <span className="trailer-line">
          <span ref={bar} />
        </span>
        <button type="button" ref={close} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
