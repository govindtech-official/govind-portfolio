import { useEffect, useRef } from 'react';
import type { Audience } from '../data/portfolio';
import { projects, type Project } from '../data/projects';
import { BackIcon } from './Icons';
import { CodeLink, LiveLink, Screen, Told, paint } from './Projects';

/** One project, explained from start to end. Its address is #/the-project-id. */
export default function Story({ project: p, audience, onAudience }: { project: Project; audience: Audience; onAudience: (a: Audience) => void }) {
  const title = useRef<HTMLHeadingElement>(null);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  const { story } = p;

  useEffect(() => title.current?.focus({ preventScroll: true }), []);

  return (
    <main className="story" style={paint(p)}>
      <header className="story-top">
        <a className="back" href="#/">
          <BackIcon /> All projects
        </a>
        <h1 ref={title} tabIndex={-1}>
          {p.title}
        </h1>
        <p className="story-line">{p.line}</p>
        <div className="story-start">
          <div>
            <Told project={p} audience={audience} onAudience={onAudience} />
            <div className="actions">
              <LiveLink project={p} />
            </div>
            <p className="note">{p.liveNote}</p>
          </div>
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
              <dt>Address</dt>
              <dd>{p.live.replace('https://', '')}</dd>
            </div>
            <div>
              <dt>Code</dt>
              <dd>
                <CodeLink project={p} />
              </dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="story-body">
        <section className="part">
          <h2>What it is</h2>
          <div>
            {story.what.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </section>

        <section className="part">
          <h2>The problem</h2>
          <div>
            <p>{story.problem}</p>
          </div>
        </section>

        <section className="part is-steps">
          <h2>How it works</h2>
          {p.sample && <p className="note">{p.sample}</p>}
          <ol>
            {story.steps.map((s) => (
              <li key={s.title}>
                <div className="step-text">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                {s.shot && (
                  <div className={`step-art${s.shot.phone ? ' is-phone-art' : s.shot.h > s.shot.w ? ' is-tall-art' : ''}`}>
                    <Screen shot={s.shot} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="part">
          <h2>What was hard</h2>
          <div>
            {story.hard.map((h) => (
              <div key={h.title} className="hard">
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="part">
          <h2>In numbers</h2>
          <dl className="numbers">
            {story.numbers.map((n) => (
              <div key={n.of}>
                <dt>{n.count}</dt>
                <dd>{n.of}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="part">
          <h2>Try it yourself</h2>
          <div>
            {story.tryIt.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <div className="actions">
              <LiveLink project={p} />
            </div>
          </div>
        </section>

        <section className="part">
          <h2>Not there yet</h2>
          <ul className="plain">
            {story.notYet.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="part">
          <h2>Built with</h2>
          <dl className="with">
            {story.with.map((w) => (
              <div key={w.name}>
                <dt>{w.name}</dt>
                <dd>{w.does}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <a className="next" href={`#/${next.id}`} style={paint(next)}>
        <span>Next project</span>
        <b>{next.title}</b>
        <span>{next.line}</span>
      </a>
    </main>
  );
}
