import { ABOUT_SOCIALS } from '../data.js';
import { Button, SocialLinks } from './ui.jsx';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__card">
          <div className="about__media">
            <div className="about__photo">
              <img src="./assets/about.webp" loading="lazy" decoding="async" alt="Brooklyn Gilbert at work" />
            </div>
            <SocialLinks items={ABOUT_SOCIALS} className="socials--card" />
          </div>

          <div className="about__content">
            <h2 className="h2">I am Professional User Experience Designer</h2>
            <div className="about__text">
              <p>
                I design and develop services for customers specializing creating stylish, modern websites, web
                services and online stores. My passion is to design digital user experiences.
              </p>
              <p>
                I design and develop services for customers specializing creating stylish, modern websites, web
                services.
              </p>
            </div>
            <div className="about__actions">
              <Button href="#portfolio">My Project</Button>
              <Button variant="outline" icon="./assets/icon-download.svg" iconPosition="left" href="#">
                Download CV
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
