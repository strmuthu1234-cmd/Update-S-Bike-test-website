import AboutHero from "@/components/about/AboutHero";
import HowWeReview from "@/components/about/HowWeReview";
import OurTeam from "@/components/about/OurTeam";
import ReviewStandards from "@/components/about/ReviewStandards";
import WhoWeAre from "@/components/about/WhoWeAre";



import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('en', 'about');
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