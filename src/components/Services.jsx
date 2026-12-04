import { LOREM_LONG, LOREM_SHORT, SERVICES } from '../data.js';
import { Button } from './ui.jsx';

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container services__inner">
        <div className="services__intro">
          <div className="services__text-block">
            <h2 className="h1">What I do?</h2>
            <div className="services__text">
              <p>{LOREM_LONG}</p>
              <p>{LOREM_SHORT}</p>
            </div>
          </div>
          <Button href="#contact">Say Hello!</Button>
        </div>

        <div className="services__list">
          {SERVICES.map((s) => (
            <article className="service-card" key={s.title}>
              <h3 className="h4">{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
