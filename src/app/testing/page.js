import TestingProcess from '@/components/testing/TestingProcess';

export async function generateMetadata() {
  return {
    title: 'Exercise Bike Reviews 2026: Verified Test Scores',
    description: 'In-depth exercise bike reviews with lab-verified scores for resistance, noise, comfort and durability. See which models our certified testers rate best in 2026.',
    keywords: 'exercise bike testing criteria, how we score exercise bikes, testing methodology',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
    },
  };
}

export default function Page() {
  return (
    <>
      <TestingProcess />
    </>
  );
}
