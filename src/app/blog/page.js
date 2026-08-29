import BlogPage from '@/components/blog/BlogPage';
import { getSEO } from '@/utils/seo';

export async function generateMetadata() {
  return getSEO('en', 'blog');
}

export default function Page() {
  return <BlogPage />;
}
