'use client';
import { useTranslations, useLocale, useLanguage } from '@/contexts/LanguageContext';
import Link from 'next/link';
import { getImage } from '@/utils/images';

export default function Footer() {
  const t = useTranslations('navigation');
  const tFooter = useTranslations('footer');
  const locale = useLocale();
  const { isLoaded } = useLanguage();
  const currentYear = new Date().getFullYear();
  const getBasePath = () => locale === 'de' ? '/de' : '';

  if (!isLoaded) {
    return (
      <footer className="bg-[#0D0D0D] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
          <div className="text-neutral-700 text-xs tracking-widest uppercase">Loading…</div>
        </div>
      </footer>
    );
  }

  const links = [
    { href: `${getBasePath()}/reviews`, label: t('reviewsLabel') },
    { href: `${getBasePath()}/guide`,   label: t('guide') },
    { href: `${getBasePath()}/blog`,    label: t('blog') },
    { href: `${getBasePath()}/about`,   label: t('about') },
  ];

  const legal = [
    { href: '/privacy', label: tFooter('privacyPolicy') },
    { href: '/terms',   label: tFooter('termsOfService') },
  ];

  return (
    <footer className="bg-[#0D0D0D] border-t border-neutral-800">

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">

          {/* Brand column */}
          <div className="md:col-span-5">
            <img
              src={getImage('brand.logoWhite')}
              alt="Exercise Bikes Test Logo"
              className="h-12 w-auto object-contain mb-8"
            />
            <p className="text-neutral-500 text-sm leading-relaxed max-w-sm font-light">
              {tFooter('description')}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-[0.6rem] font-bold tracking-[0.2em] uppercase text-neutral-600 mb-6">
              {tFooter('quickLinks')}
            </h3>
            <ul className="space-y-4">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-neutral-500 hover:text-white text-sm transition-colors duration-200 font-light"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="md:col-span-2">
            <h3 className="text-[0.6rem] font-bold tracking-[0.2em] uppercase text-neutral-600 mb-6">
              {tFooter('legal')}
            </h3>
            <ul className="space-y-4">
              {legal.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-neutral-500 hover:text-white text-sm transition-colors duration-200 font-light"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-neutral-700 text-[0.65rem] uppercase tracking-[0.12em] font-semibold">
            © {currentYear} Exercise Bike. {tFooter('allRightsReserved')}
          </p>
          <p className="text-neutral-800 text-[0.65rem] uppercase tracking-[0.12em] font-semibold">
            {tFooter('tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
