import { LOREM_SUB, PROJECTS } from '../data.js';
import { Button, SectionHeading } from './ui.jsx';

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__image">
        <img src={project.image} alt="" loading="lazy" />
      </div>
      <div className="project-card__body">
        <div className="project-card__text">
          <p className="project-card__category">{project.category}</p>
          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.text}</p>
        </div>
        <Button variant="outline" icon="./assets/arrow-right-primary.svg" href="#">
          Case Study
        </Button>
      </div>
    </article>
  );
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio section">
      <div className="container">
        <SectionHeading title="Portfolio" subtitle={LOREM_SUB} />
        <div className="portfolio__grid">
          {PROJECTS.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
        <div className="portfolio__more">
          <Button href="#">More Project</Button>
        </div>
      </div>
    </section>
  );
}
