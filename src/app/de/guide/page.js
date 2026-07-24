import GuideHero from '@/components/guide/GuideHero';
import KeyFeatures from '@/components/guide/KeyFeatures';
import UseCase from '@/components/guide/UseCase';
import ComparisonTips from '@/components/guide/ComparisonTips';
import FAQ from '@/components/guide/FAQ';

export async function generateMetadata() {
  return {
    title: 'Heimtrainer kaufen 2026: Der große Kaufratgeber',
    description: 'Worauf beim Heimtrainer-Kauf achten? Zertifizierte Trainer erklären Widerstand, Schwungrad, Komfort und Smart-Features – mit Empfehlungen aus 40+ Tests.',
    keywords: 'Heimtrainer kaufen, Heimtrainer Funktionen, Motorleistung, Riemenlänge, Steuereinstellungen, Heimtrainer Ratgeber',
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