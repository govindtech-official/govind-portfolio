import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolio';
import { useScrollLock } from '../hooks/smoothScroll';

const links = [
  { id: 'projects', name: 'Projects' },
  { id: 'work', name: 'Experience' },
  { id: 'credits', name: 'Skills' },
  { id: 'contact', name: 'Contact' },
];

export default function Nav({ hidden, onHero, goTo }: { hidden: boolean; onHero: boolean; goTo: (id: string) => void }) {
  const [away, setAway] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  useScrollLock(open);

  // The bar steps aside while reading down and comes back on the way up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last.current) < 6) return;
      setAway(y > 320 && y > last.current);
      last.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => goTo(id), 0);
  };

  if (hidden) return null;
  return (
    <header className={`bar${(solid || !onHero || open) ? ' is-solid' : ''}${away && !open ? ' is-away' : ''}`}>
      <button type="button" className="bar-name" onClick={() => go('top')}>
        {profile.name}
      </button>
      <nav className="bar-links" aria-label="Main">
        {links.map((l) => (
          <button key={l.id} type="button" onClick={() => go(l.id)}>
            {l.name}
          </button>
        ))}
      </nav>
      <button type="button" className="bar-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      {open && (
        <nav id="menu" className="menu" aria-label="Main">
          {links.map((l) => (
            <button key={l.id} type="button" onClick={() => go(l.id)}>
              {l.name}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
