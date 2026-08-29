import ReviewsPage from '@/components/reviews/ReviewsPage';
import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('en', 'reviews');
}

export default function Page() {
  return (
    <>
      <ReviewsPage />
    </>
  );
}
