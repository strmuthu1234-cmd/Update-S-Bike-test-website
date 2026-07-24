import TestingProcessDe from '@/components/testing/TestingProcessDe';

export async function generateMetadata() {
  return {
    title: 'Heimtrainer Test 2026: Geprüfte Bewertungen im Überblick',
    description: 'Ausführliche Heimtrainer-Reviews mit geprüften Bewertungen zu Widerstand, Lautstärke, Komfort und Haltbarkeit. So bewerten unsere zertifizierten Tester 2026.',
    keywords: 'Heimtrainer Testkriterien, wie wir Heimtrainer bewerten, Testmethodik',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
    },
  };
}

export default function Page() {
  return (
    <>
      <TestingProcessDe />
    </>
  );
}
