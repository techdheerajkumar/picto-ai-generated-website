import { LOREM_SUB, POSTS } from '../data.js';
import { Pagination, SectionHeading } from './ui.jsx';

export default function Blog() {
  return (
    <section id="blog" className="blog section">
      <div className="container">
        <SectionHeading title="Blog" subtitle={LOREM_SUB} className="section-heading--blog" />
        <div className="blog__grid">
          {POSTS.map((post) => (
            <article className="blog-card" key={post.id}>
              <div className="blog-card__image">
                <img src={post.image} alt="" loading="lazy" />
              </div>
              <div className="blog-card__body">
                <p className="blog-card__meta">
                  <span>{post.date}</span>
                  <span>/</span>
                  <span>{post.comments}</span>
                </p>
                <h3 className="blog-card__title">
                  <a href="#">{post.title}</a>
                </h3>
              </div>
            </article>
          ))}
        </div>
        <div className="blog__pagination">
          <Pagination />
        </div>
      </div>
    </section>
  );
}
