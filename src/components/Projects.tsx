import type { CSSProperties } from 'react';
import { audiences, type Audience } from '../data/portfolio';
import { projects, type Project, type Shot } from '../data/projects';
import { OutIcon } from './Icons';

/** A project's own colours, used on its block here and on its page. */
export const paint = ({ colours: c }: Project) => ({ '--back': c.back, '--text': c.text, '--key': c.key, '--on-key': c.onKey }) as CSSProperties;

export function Screen({ shot, eager = false }: { shot: Shot; eager?: boolean }) {
  return (
    <img
      className={shot.phone ? 'screen is-phone' : 'screen'}
      src={shot.src}
      alt={shot.alt}
      width={shot.w}
      height={shot.h}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export function Told({ project, audience, onAudience }: { project: Project; audience: Audience; onAudience: (a: Audience) => void }) {
  return (
    <div className="told">
      <div className="told-for" role="group" aria-label={`Who ${project.title} is explained to`}>
        <span>Told to a</span>
        {audiences.map((a) => (
          <button key={a.id} type="button" aria-pressed={a.id === audience} onClick={() => onAudience(a.id)}>
            {a.name.toLowerCase()}
          </button>
        ))}
      </div>
      {/* All three stand in the same place, so the page does not jump when you switch. */}
      <div className="told-text">
        {audiences.map((a) => (
          <p key={a.id} className={a.id === audience ? 'is-on' : ''}>
            {project.told[a.id]}
          </p>
        ))}
      </div>
    </div>
  );
}

export function LiveLink({ project }: { project: Project }) {
  return (
    <a className="button" href={project.live} target="_blank" rel="noreferrer">
      Open the live site <OutIcon />
    </a>
  );
}

export function CodeLink({ project }: { project: Project }) {
  if (!project.code) return <>Private</>;
  return (
    <a className="link" href={project.code} target="_blank" rel="noreferrer">
      On GitHub
    </a>
  );
}

export default function Projects({ audience, onAudience }: { audience: Audience; onAudience: (a: Audience) => void }) {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="lead">
        <h2 id="projects-title">Projects</h2>
        <p>Four things I built. All of them are online, so open one and try it. Each has a page that explains the whole thing.</p>
      </div>

      {projects.map((p) => (
        <article key={p.id} className="block" style={paint(p)} aria-labelledby={`title-${p.id}`}>
          <div className="block-head">
            <h3 id={`title-${p.id}`}>
              <a href={`#/${p.id}`}>{p.title}</a>
            </h3>
            <p>{p.line}</p>
          </div>

          <div className="block-side">
            <a className="block-art" href={`#/${p.id}`} tabIndex={-1} aria-hidden>
              <Screen shot={p.cover} />
              <Screen shot={p.second} />
            </a>
            {p.sample && <p className="note">{p.sample}</p>}
          </div>

          <div className="block-copy">
            <Told project={p} audience={audience} onAudience={onAudience} />
            <div className="actions">
              <LiveLink project={p} />
              <a className="link" href={`#/${p.id}`}>
                Read the full story
              </a>
            </div>
            <p className="note">{p.liveNote}</p>
            <dl className="facts">
              <div>
                <dt>Status</dt>
                <dd>{p.status}</dd>
              </div>
              <div>
                <dt>Built</dt>
                <dd>{p.built}</dd>
              </div>
              <div>
                <dt>With</dt>
                <dd>{p.made}</dd>
              </div>
              <div>
                <dt>Code</dt>
                <dd>
                  <CodeLink project={p} />
                </dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </section>
  );
}
