import TestingProcess from '@/components/testing/TestingProcess';

import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('en', 'testing');
}

export default function Page() {
  return (
    <>
      <TestingProcess />
    </>
  );
}
