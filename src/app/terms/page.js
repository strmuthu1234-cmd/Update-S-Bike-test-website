import TermsSection from '@/components/terms/TermsSection';
import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('en', 'terms');
}

export default function Page() {
  return (
    <>
      <TermsSection />
    </>
  );
}
