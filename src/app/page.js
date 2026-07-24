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

    title: 'Best Exercise Bikes 2026: Expert-Tested Reviews & Ranks',
    description: 'We tested 60+ exercise bikes with certified fitness pros. Compare verified scores for performance, noise, comfort and value to find the best home bike in 2026.',
    keywords: 'Exercise Bike reviews, Exercise Bike testing, best Exercise Bikes 2025, fitness equipment reviews, Exercise Bike buying guide',
    openGraph: {
      title: 'Exercise Bike Reviews - Expert Exercise Bike Testing & Ratings 2025',
      description: 'Independent Exercise Bike reviews from certified fitness professionals',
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