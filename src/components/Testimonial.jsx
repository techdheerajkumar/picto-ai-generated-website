import { LOREM_SUB, TESTIMONIALS } from '../data.js';
import { Pagination, SectionHeading } from './ui.jsx';

export default function Testimonial() {
  const t = TESTIMONIALS[0];
  return (
    <section className="testimonial">
      <div className="container testimonial__inner">
        <SectionHeading title="Testimonial" subtitle={LOREM_SUB} className="section-heading--dark" />
        <figure className="testimonial__body">
          <blockquote>{t.quote}</blockquote>
          <figcaption>
            <span className="testimonial__name">{t.name}</span>
            <span className="testimonial__role">{t.role}</span>
          </figcaption>
        </figure>
        <Pagination />
      </div>
    </section>
  );
}
