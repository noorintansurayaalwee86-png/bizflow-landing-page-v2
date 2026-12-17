import { useState } from 'react';
import { ComparisonSection } from './components/ComparisonSection';
import { DemoSection } from './components/DemoSection';
import { FaqSection } from './components/FaqSection';
import { FeaturesSection } from './components/FeaturesSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { PricingSection } from './components/PricingSection';
import { ProblemsSection } from './components/ProblemsSection';
import { SolutionSection } from './components/SolutionSection';
import { SuitableSection } from './components/SuitableSection';
import type { ScreenshotItem } from './data/siteContent';

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<ScreenshotItem | null>(null);

  return (
    <>
      <HeroSection onOpenLightbox={setLightboxImage} />
      <main>
        <ProblemsSection />
        <SolutionSection onOpenLightbox={setLightboxImage} />
        <FeaturesSection onOpenLightbox={setLightboxImage} />
        <ComparisonSection />
        <DemoSection />
        <SuitableSection />
        <FaqSection />
        <PricingSection />
      </main>
      <FinalCtaFooter />
      <LightboxModal activeImage={lightboxImage} onClose={() => setLightboxImage(null)} />
    </>
  );
}
