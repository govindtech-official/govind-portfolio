import { useEffect, useState } from 'react';
import { audiences, profile, type Audience } from '../data/portfolio';
import { PlayIcon } from './Icons';

type Props = {
  opening: boolean;
  onStart: (audience: Audience | null) => void;
  onTrailer: () => void;
  goTo: (id: string) => void;
};

/**
 * The film poster. While `opening` is on it plays the title and asks who is watching;
 * after that the same poster is the top of the home page.
 */
export default function Hero({ opening, onStart, onTrailer, goTo }: Props) {
  const [played, setPlayed] = useState(opening);

  // Scrolling, swiping or Escape means the visitor wants to get on with it.
  useEffect(() => {
    if (!opening) return;
    setPlayed(true);
    const skip = () => onStart(null);
    const onKey = (e: KeyboardEvent) => {
      if (['Escape', 'ArrowDown', 'PageDown'].includes(e.key)) skip();
    };
    window.addEventListener('wheel', skip, { passive: true });
    window.addEventListener('touchmove', skip, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', skip);
      window.removeEventListener('touchmove', skip);
      window.removeEventListener('keydown', onKey);
    };
  }, [opening, onStart]);

  return (
    <section id="top" className={`hero${opening ? ' is-opening' : ''}${played ? ' has-played' : ''}`}>
      {opening && <p className="hero-studio">A {profile.name} original</p>}

      <h1 className="hero-name" aria-label={profile.name}>
        <span className="hero-word" aria-hidden>
          <span>{profile.first}</span>
        </span>
        <span className="hero-face">
          <img
            src={profile.portrait.src}
            srcSet={profile.portrait.srcSet}
            sizes="(max-width: 1000px) 130vw, 95vh"
            width={1254}
            height={1254}
            alt={profile.portrait.alt}
          />
        </span>
        <span className="hero-word" aria-hidden>
          <span>{profile.last}</span>
        </span>
      </h1>

      {opening ? (
        <div className="hero-copy hero-ask">
          <p className="hero-role">{profile.role}</p>
          <h2 id="ask">Who’s watching?</h2>
          <ul aria-labelledby="ask">
            {audiences.map((a) => (
              <li key={a.id}>
                <button type="button" onClick={() => onStart(a.id)}>
                  <b>{a.name}</b>
                  <span>{a.gets}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="hero-copy">
          <p className="hero-role">{profile.role}</p>
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-facts">{profile.facts}</p>
          <div className="hero-actions">
            <button type="button" className="button" onClick={() => goTo('projects')}>
              See the projects
            </button>
            <button type="button" className="button is-quiet" onClick={onTrailer}>
              <PlayIcon /> Play the trailer
            </button>
          </div>
        </div>
      )}

      {opening && (
        <button type="button" className="hero-skip" onClick={() => onStart(null)}>
          Skip
        </button>
      )}
    </section>
  );
}
