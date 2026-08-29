import AboutHero from '@/components/about/AboutHero';
import HowWeReview from '@/components/about/HowWeReview';
import ReviewStandards from '@/components/about/ReviewStandards';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurTeam from '@/components/about/OurTeam';

import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('de', 'about');
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <AboutHero />
      <HowWeReview />
      <OurTeam />
      <ReviewStandards />
      <WhoWeAre />
    </div>
  );
}
