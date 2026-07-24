import GuideHero from '@/components/guide/GuideHero';
import KeyFeatures from '@/components/guide/KeyFeatures';
import UseCase from '@/components/guide/UseCase';
import ComparisonTips from '@/components/guide/ComparisonTips';
import FAQ from '@/components/guide/FAQ';


export async function generateMetadata() {
  return {
    title: 'How to Choose an Exercise Bike: 2026 Buying Guide',
    description: 'What should you look for in an exercise bike? Certified trainers explain resistance, flywheel, comfort and smart features, with picks from 40+ tested bikes.',
    keywords: 'exercise bike buying guide, exercise bike features, motor power, belt size, incline settings, home exercise bike advice',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
        },
  };
}


export default function GuidePage() {
  return (
    <div className="min-h-screen">
      <GuideHero />
      <KeyFeatures />
      <UseCase />
      <ComparisonTips />
      <FAQ />
    </div>
  );
}