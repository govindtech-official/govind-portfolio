import { certificates, skills, tookPart } from '../data/portfolio';

/** Skills and certificates, set like the end credits of a film. */
export default function Credits() {
  return (
    <section id="credits" className="credits">
      <h2>Skills</h2>
      <dl>
        {skills.map((s) => (
          <div key={s.job}>
            <dt>{s.job}</dt>
            <dd>
              {s.names.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <h2>Certificates</h2>
      <Certificates items={certificates} />
      <h2 className="is-small">Also took part in</h2>
      <Certificates items={tookPart} />
    </section>
  );
}

function Certificates({ items }: { items: typeof certificates }) {
  return (
    <dl className="is-long">
      {items.map((c) => (
        <div key={c.name}>
          <dt>{c.by}</dt>
          <dd>
            <span>{c.name}</span>
            <small>{c.when}</small>
          </dd>
        </div>
      ))}
    </dl>
  );
}
