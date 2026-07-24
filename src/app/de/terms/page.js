import TermsSectionDe from '@/components/terms/TermsSectionDe';

export async function generateMetadata() {
  return {
    title: 'Nutzungsbedingungen | Heimtrainer Test',
    description: 'Die Nutzungsbedingungen unserer unabhängigen Heimtrainer-Test-Plattform: Nutzung der Inhalte, Nutzerbeiträge, Haftung und anwendbares Recht.',
    keywords: 'Nutzungsbedingungen, Heimtrainer Test AGB, allgemeine Geschäftsbedingungen',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
    },
  };
}

export default function Page() {
  return (
    <>
      <TermsSectionDe />
    </>
  );
}
