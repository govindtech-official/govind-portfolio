import { education, experience } from '../data/portfolio';

export default function Work() {
  return (
    <section id="work" className="work">
      <h2>Experience</h2>
      <List items={experience} />
      <h2>Education</h2>
      <List items={education} />
    </section>
  );
}

function List({ items }: { items: typeof experience }) {
  return (
    <ol>
      {items.map((x) => (
        <li key={x.title}>
          <p className="work-when">{x.when}</p>
          <div>
            <h3>{x.title}</h3>
            <p className="work-role">{x.role}</p>
            <p>{x.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
