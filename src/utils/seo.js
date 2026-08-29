import enSeo from '@/content/en/seo.json';
import deSeo from '@/content/de/seo.json';
import { getImage } from '@/utils/images';

const SEO = { en: enSeo, de: deSeo };

// Resolves { title, description, keywords, alternates, openGraph, icons } for a
// generateMetadata() call, with optional per-instance overrides (e.g. a brand's
// own SEO title/description) layered on top of the page-level defaults.
export function getSEO(locale, page, overrides = {}) {
  const base = SEO[locale]?.[page] || SEO.en[page] || {};
  const title = overrides.title || base.title;
  const description = overrides.description || base.description;

  return {
    title,
    description,
    keywords: overrides.keywords || base.keywords,
    alternates: {
      canonical: overrides.canonical || base.canonical,
    },
    openGraph: {
      title: base.ogTitle || title,
      description: base.ogDescription || description,
      type: 'website',
    },
    icons: {
      icon: getImage(base.ogImageId || 'brand.favicon'),
    },
  };
}
