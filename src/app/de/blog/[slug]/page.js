import { notFound } from 'next/navigation';
import { getBlogPost, getAllBlogSlugs } from '@/utils/blog';
import BlogPostContent from '@/components/blog/BlogPostContent';

const LOCALE = 'de';

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: 'Beitrag nicht gefunden',
      description: 'Der angeforderte Blogbeitrag konnte nicht gefunden werden.',
    };
  }

  const seo = post.seo?.[LOCALE];

  return {
    title: seo?.title || post.title[LOCALE],
    description: seo?.description || post.title[LOCALE].substring(0, 160),
    keywords: 'Heimtrainer Workouts, Gewichtsverlust, Fitnesstraining, HIIT',
    alternates: {
      canonical: `/de/blog/${slug}`,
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
