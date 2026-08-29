import PrivacySection from '@/components/privacy/PrivacySection';
import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('de', 'privacy');
}

export default function Page() {
  return (
    <>
      <PrivacySection />
    </>
  );
}
