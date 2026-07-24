
import ReviewsPage from '@/components/reviews/ReviewsPage';
// import WalkingPadComparison from '../comparison/page';

export async function generateMetadata() {
  return {
    title: 'Best Smart Exercise Bikes 2026: Tested & Compared',
    description: 'Which smart exercise bike is best? Certified pros compare Sportstech, Peloton-class and more on power accuracy, ride feel, connectivity and value.',
    keywords: 'Exercise Bike reviews 2026, best Exercise Bikes, Exercise Bike comparison, fitness equipment reviews',
    icons: {
      icon: 'https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png'
        },
  };
}

export default function Page() {
  return(
    <>
     <ReviewsPage />
    </>
  )
}
