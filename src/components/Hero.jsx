import { STATS } from '../data.js';
import { Button } from './ui.jsx';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <h1 className="display">
            Hello, I’m
            <br />
            Brooklyn Gilbert
          </h1>
          <p className="hero__intro">
            I'm a Freelance <mark>UI/UX Designer</mark> and <mark>Developer</mark> based in London, England. I
            strives to build immersive and beautiful web applications through carefully crafted code and
            user-centric design.
          </p>
          <Button href="#contact">Say Hello!</Button>

          <dl className="stats">
            {STATS.map((s, i) => (
              <div className="stats__group" key={s.label}>
                {i > 0 && (
                  <span className="stats__divider" aria-hidden="true">
                    <img src="./assets/stat-divider.svg" alt="" width="106" height="3" />
                  </span>
                )}
                <div className="stats__item">
                  <dt className="stats__value">{s.value}</dt>
                  <dd className="stats__label">{s.label}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__photo">
          <img src="./assets/hero.webp" fetchPriority="high" alt="Portrait of Brooklyn Gilbert" />
        </div>
      </div>
    </section>
  );
}
