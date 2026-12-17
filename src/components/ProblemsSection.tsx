import { PROBLEMS_CONTENT } from '../data/siteContent';
import { Reveal } from './Reveal';

export function ProblemsSection() {
  return (
    <section className="light" id="masalah">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{PROBLEMS_CONTENT.eyebrow}</span>
          <h2>{PROBLEMS_CONTENT.heading}</h2>
          <p className="lead">{PROBLEMS_CONTENT.lead}</p>
        </Reveal>

        <div className="ps-grid g3">
          {PROBLEMS_CONTENT.items.map((item, idx) => (
            <Reveal key={item.number} as="article" className="card" staggerIndex={idx}>
              <div className="ico">{item.number}</div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
