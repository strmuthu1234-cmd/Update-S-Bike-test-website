import PrivacySectionDe from '@/components/privacy/PrivacySectionDe';

export async function generateMetadata() {
  return {
    title: 'Datenschutzerklärung | Heimtrainer Test',
    description: 'Wie wir Ihre Daten auf unserer unabhängigen Heimtrainer-Test-Plattform erfassen, nutzen und schützen – und welche Datenschutz-Rechte Ihnen zustehen.',
    keywords: 'Datenschutz, Heimtrainer Test Datenschutz, Datenschutzerklärung, DSGVO',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
    },
  };
}

export default function Page() {
  return (
    <>
      <PrivacySectionDe />
    </>
  );
}
