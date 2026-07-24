import PrivacySection from '@/components/privacy/PrivacySection';

export async function generateMetadata() {
  return {
    title: 'Privacy Policy | Exercise Bike Reviews',
    description: 'How we collect, use and protect your data on our independent exercise bike testing and review platform, and the privacy choices and rights available to you.',
    keywords: 'privacy policy, exercise bike reviews privacy, data protection, GDPR, CCPA',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
    },
  };
}

export default function Page() {
  return (
    <>
      <PrivacySection />
    </>
  );
}
