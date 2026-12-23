import { profile } from '../data/portfolio';
import { useSmoothScroll } from '../hooks/smoothScroll';

export default function Contact({ onReplay }: { onReplay?: () => void }) {
  const { scrollTo } = useSmoothScroll();
  return (
    <footer id="contact" className="contact">
      <h2>{profile.open}</h2>
      <p>{profile.place}</p>
      <ul>
        <li>
          <span>Email</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <span>Phone</span>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
        </li>
        <li>
          <span>LinkedIn</span>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            govind-raj2607
          </a>
        </li>
        <li>
          <span>GitHub</span>
          <a href={profile.github} target="_blank" rel="noreferrer">
            govindtech-official
          </a>
        </li>
      </ul>
      <div className="contact-end">
        <p>
          {profile.name}, {profile.role}
        </p>
        <div>
          {onReplay && (
            <button type="button" onClick={onReplay}>
              Replay the opening
            </button>
          )}
          <button type="button" onClick={() => scrollTo(0)}>
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
