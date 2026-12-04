import { LOREM_SUB } from '../data.js';
import { Button } from './ui.jsx';

export default function CallToAction() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <h2 className="h1">
          Do you have Project Idia?
          <br />
          Let's discuss your project!
        </h2>
        <p className="cta__sub">{LOREM_SUB}</p>
        <Button href="#contact" icon="./assets/arrow-right-white.svg">
          Let’s work Together
        </Button>
      </div>
    </section>
  );
}
