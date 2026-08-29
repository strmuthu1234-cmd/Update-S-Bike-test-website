'use client';
import { useLocale, useTranslations } from '@/contexts/LanguageContext';
import Link from 'next/link';
import { getImage } from '@/utils/images';

export default function BlogPage() {
  const locale = useLocale();
  const t = useTranslations('blog');
  const posts = t('posts');

  const getBasePath = () => (locale === 'de' ? '/de' : '');

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-primary-50 py-16 px-4 md:px-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {t('listPage.pageTitle')}
          </h1>
          <div className="divider-emerald mb-6"></div>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl">
            {t('listPage.pageSubtitle')}
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {Array.isArray(posts) && posts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-gray-100 rounded-2xl shadow-card hover:shadow-card-hover hover:border-primary-200 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <Link
                  href={`${getBasePath()}/blog/${post.slug}`}
                  className="block overflow-hidden"
                >
                  <div className="aspect-[8/9]">
                    <img
                      src={getImage(post.imageId)}
                      alt={post.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-4 sm:p-6">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs sm:text-sm text-gray-500">
                      {post.date}
                    </span>
                    <Link
                      href={`${getBasePath()}/blog/${post.slug}`}
                      className="text-green-600 font-semibold text-xs sm:text-sm hover:text-primary-700 transition-colors"
                    >
                      {t('listPage.readMoreCta')}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
