import { notFound } from 'next/navigation';
import { getBlogPost, getAllBlogSlugs } from '@/utils/blog';
import BlogPostContent from '@/components/blog/BlogPostContent';

const LOCALE = 'en';

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
      description: 'The requested blog post could not be found.',
    };
  }

  const seo = post.seo?.[LOCALE];

  return {
    title: seo?.title || post.title[LOCALE],
    description: seo?.description || post.title[LOCALE].substring(0, 160),
    keywords: 'exercise bike workouts, weight loss, fitness training, HIIT',
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default function BlogPost({ params }) {
  const { slug } = params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  return <BlogPostContent post={post} locale={LOCALE} />;
}
