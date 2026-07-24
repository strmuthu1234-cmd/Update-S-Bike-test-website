

export const dynamic = 'force-static';
import HeroSection from '@/components/homepage/HeroSection';
import ExpertOverview from '@/components/homepage/ExpertOverview';
import PopularBrands from '@/components/homepage/PopularBrands';
import TestingProcess from '@/components/homepage/TestingProcess';
import ExpertOpinion from '@/components/homepage/ExpertOpinion';
import BestTreadmills from '@/components/homepage/BestTreadmills';
import CustomerReviews from '@/components/homepage/CustomerReviews';

export async function generateMetadata() {
  return {
    title: 'Beste Heimtrainer 2026: Getestet & bewertet von Profis',
    description: 'Wir haben 60+ Heimtrainer mit zertifizierten Fitness-Profis getestet. Vergleichen Sie geprüfte Bewertungen zu Leistung, Lautstärke, Komfort und Preis-Leistung.',
    keywords: 'Heimtrainer Tests, Heimtrainer Bewertungen, beste Heimtrainer 2025, Fitnessgeräte Tests, Heimtrainer Kaufratgeber',
    openGraph: {
      title: 'Heimtrainer Tests - Experten Heimtrainer Tests & Bewertungen 2025',
      description: 'Unabhängige Heimtrainer-Bewertungen von zertifizierten Fitness-Profis',
      type: 'website',
    },
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
        },
  };
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
       <HeroSection />
       {/* <ExpertOverview /> */}
       <TestingProcess />
       <ExpertOpinion />
       <BestTreadmills />
       <CustomerReviews />
      <PopularBrands />
    </div>
  );
}