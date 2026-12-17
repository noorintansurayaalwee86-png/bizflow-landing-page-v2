import { SOLUTION_CONTENT, type ScreenshotItem } from '../data/siteContent';
import { Reveal } from './Reveal';
import { ScreenshotButton } from './ScreenshotButton';

interface SolutionSectionProps {
  onOpenLightbox: (item: ScreenshotItem) => void;
}

export function SolutionSection({ onOpenLightbox }: SolutionSectionProps) {
  return (
    <section className="dark" id="penyelesaian">
      <div className="wrap solve">
        <Reveal staggerIndex={0}>
          <span className="eyebrow">{SOLUTION_CONTENT.eyebrow}</span>
          <h2>{SOLUTION_CONTENT.heading}</h2>
          <p className="lead">{SOLUTION_CONTENT.lead}</p>
          <ul className="checks">
            {SOLUTION_CONTENT.checks.map((check) => (
              <li key={check}>{check}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal staggerIndex={1}>
          <ScreenshotButton item={SOLUTION_CONTENT.screenshot} onOpen={onOpenLightbox} />
        </Reveal>
      </div>
    </section>
  );
}
