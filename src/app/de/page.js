

export const dynamic = 'force-static';
import HeroSection from '@/components/homepage/HeroSection';
import ExpertOverview from '@/components/homepage/ExpertOverview';
import PopularBrands from '@/components/homepage/PopularBrands';
import TestingProcess from '@/components/homepage/TestingProcess';
import ExpertOpinion from '@/components/homepage/ExpertOpinion';
import FeaturedProducts from '@/components/homepage/FeaturedProducts';
import CustomerReviews from '@/components/homepage/CustomerReviews';
import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('de', 'home');
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
       <HeroSection />
       {/* <ExpertOverview /> */}
       <TestingProcess />
       <ExpertOpinion />
       <FeaturedProducts />
       <CustomerReviews />
      <PopularBrands />
    </div>
  );
}