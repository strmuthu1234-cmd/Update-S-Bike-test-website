import TermsSection from '@/components/terms/TermsSection';

export async function generateMetadata() {
  return {
    title: 'Terms of Service | Exercise Bike Reviews',
    description: 'The terms for using our independent exercise bike review platform: content use, user contributions, disclaimers, liability limits and governing law.',
    keywords: 'terms of service, exercise bike reviews terms, terms and conditions',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
    },
  };
}

export default function Page() {
  return (
    <>
      <TermsSection />
    </>
  );
}
