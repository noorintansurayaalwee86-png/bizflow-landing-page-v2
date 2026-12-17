import { FAQ_CONTENT } from '../data/siteContent';
import { Reveal } from './Reveal';

export function FaqSection() {
  return (
    <section className="beige" id="faq">
      <div className="wrap">
        <Reveal className="head center" staggerIndex={0}>
          <span className="eyebrow">{FAQ_CONTENT.eyebrow}</span>
          <h2>{FAQ_CONTENT.heading}</h2>
        </Reveal>

        <Reveal className="faq" staggerIndex={1}>
          {FAQ_CONTENT.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
