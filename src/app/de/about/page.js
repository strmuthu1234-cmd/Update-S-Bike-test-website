import AboutHero from '@/components/about/AboutHero';
import HowWeReview from '@/components/about/HowWeReview';
import ReviewStandards from '@/components/about/ReviewStandards';
import WhoWeAre from '@/components/about/WhoWeAre';
import OurTeam from '@/components/about/OurTeam';

export async function generateMetadata() {
  return {
    title: 'Wie wir Heimtrainer testen | Über unsere Experten',
    description: 'Unser NASM- & ACE-zertifiziertes Team hat 60+ Heimtrainer nach einem 6-Punkte-Protokoll getestet: Leistung, Lautstärke, Komfort, Haltbarkeit und Sicherheit.',
    keywords: 'über Exercise Bike-Bewertungen, Experten-Test Team, Bewertungsmethodik, Fitnessgeräte Standards',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
        },
  };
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
