import { LOREM_LONG, LOREM_SHORT, PROCESS_STEPS } from '../data.js';

export default function WorkProcess() {
  return (
    <section id="process" className="process">
      <div className="container process__inner">
        <div className="process__intro">
          <h2 className="h1">Work Process</h2>
          <div className="process__text">
            <p>{LOREM_LONG}</p>
            <p>{LOREM_SHORT}</p>
          </div>
        </div>

        <ol className="process__grid">
          {PROCESS_STEPS.map((step) => (
            <li className="process-card" key={step.title}>
              <span className="process-card__icon">
                <img src={step.icon} alt="" width="32" height="32" />
              </span>
              <div className="process-card__body">
                <h3 className="h5">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
