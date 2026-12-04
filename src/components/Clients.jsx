import { CLIENTS, LOREM_SUB } from '../data.js';
import { SectionHeading } from './ui.jsx';

export default function Clients() {
  return (
    <section className="clients section">
      <div className="container">
        <SectionHeading title="Happy Clients" subtitle={LOREM_SUB} />
        <ul className="clients__logos">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <img src={c.logo} alt={c.name} width="200" height="200" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
