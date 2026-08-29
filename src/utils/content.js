// Central content loader. All translated UI copy lives in src/content/{en,de}/*.json,
// split by page/section. This module merges those files into the shape consumers
// already expect via useTranslations()/t() in LanguageContext (e.g. t('homepage.heroTitle'),
// t('about.ourTeam.title')) so the JSON files can be edited (by n8n or by hand) without
// touching any component.

import enCommon from '@/content/en/common.json';
import enHome from '@/content/en/home.json';
import enAbout from '@/content/en/about.json';
import enGuides from '@/content/en/guides.json';
import enBlog from '@/content/en/blog.json';
import enBrands from '@/content/en/brands.json';
import enReviews from '@/content/en/reviews.json';
import enTesting from '@/content/en/testing.json';
import enLegal from '@/content/en/legal.json';

import deCommon from '@/content/de/common.json';
import deHome from '@/content/de/home.json';
import deAbout from '@/content/de/about.json';
import deGuides from '@/content/de/guides.json';
import deBlog from '@/content/de/blog.json';
import deBrands from '@/content/de/brands.json';
import deReviews from '@/content/de/reviews.json';
import deTesting from '@/content/de/testing.json';
import deLegal from '@/content/de/legal.json';

export const translations = {
  en: {
    navigation: enCommon.navigation,
    common: enCommon.common,
    footer: enCommon.footer,
    homepage: enHome,
    about: enAbout,
    guide: enGuides,
    blog: enBlog,
    brands: enBrands,
    reviews: enReviews,
    testing: enTesting,
    legal: enLegal,
  },
  de: {
    navigation: deCommon.navigation,
    common: deCommon.common,
    footer: deCommon.footer,
    homepage: deHome,
    about: deAbout,
    guide: deGuides,
    blog: deBlog,
    brands: deBrands,
    reviews: deReviews,
    testing: deTesting,
    legal: deLegal,
  },
};

// getContent('en', 'homepage.expertOpinion.trainerName') -> resolved value or undefined
export function getContent(locale, path) {
  const root = translations[locale] || translations.en;
  return path.split('.').reduce((value, key) => (value && typeof value === 'object' ? value[key] : undefined), root);
}
