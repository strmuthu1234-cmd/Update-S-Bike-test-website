import ReviewsPage from '@/components/reviews/ReviewsPage';

export async function generateMetadata() {
  return {
    title: 'Beste Smart-Heimtrainer 2026: Getestet & verglichen',
    description: 'Welches Smart-Bike ist das beste? Profis vergleichen Watt-Genauigkeit, Fahrgefühl, Konnektivität und Preis-Leistung. Sehen Sie das Ranking der besten Modelle.',
    keywords: 'Exercise Bike Tests 2026, beste Laufbänder, Exercise Bike Vergleich, Fitnessgeräte Tests',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
        },
  };
}

export default function Page() {
  return <ReviewsPage />;
}
