import TermsSection from '@/components/terms/TermsSection';
import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('de', 'terms');
}

export default function Page() {
  return (
    <>
      <TermsSection />
    </>
  );
}
