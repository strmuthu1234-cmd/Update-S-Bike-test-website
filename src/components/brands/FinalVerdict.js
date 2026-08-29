'use client';
import { useTranslations, useLocale } from '@/contexts/LanguageContext';
import { getGermanGrade } from '@/utils/germanGrades';
 
export default function FinalVerdict({ brand }) {
  const t = useTranslations('brands');
  const locale = useLocale();
  const brandGrade = getGermanGrade(brand.rating, locale);
 
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold uppercase tracking-wider px-3 sm:px-4 py-1 sm:py-1.5 rounded-full mb-4 sm:mb-5">
            {t('verdictEyebrow')}
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            {t('finalVerdict')}
          </h2>
          <div className="divider-emerald mt-4"></div>
        </div>
 
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-gray-100 rounded-2xl shadow-card p-4 sm:p-8 lg:p-12">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
                {brand.name} {brand.model}
              </h3>
              <div className="flex justify-center mb-2">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${brandGrade.badgeClass}`}
                  style={brandGrade.badgeStyle}
                >
                  Note {brandGrade.note} ({brandGrade.label})
                </span>
              </div>
            </div>
 
            <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed text-center mb-6 sm:mb-10">
              {brand.verdict[locale]}
            </p>
 
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a
                href={brand.buyLink}
                target={brand.buyLink !== '#' ? '_blank' : '_self'}
                rel={brand.buyLink !== '#' ? 'noopener noreferrer' : ''}
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary-600 text-white rounded-xl font-semibold text-xs sm:text-sm hover:bg-primary-700 transition-colors shadow-emerald">
                <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m4.5-6v6m4-6v6m4-6v6" />
                </svg>
                {t('buyNow')}
              </a>
 
              {brand.amazonLink && (
                <a
                  href={brand.amazonLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-[#FF9900] text-black rounded-xl font-semibold text-xs sm:text-sm hover:bg-[#e88b00] transition-colors shadow">
                  <svg className="w-4 sm:w-5 h-4 sm:h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15.93 17.09c-.18.16-.43.17-.63.06-.89-.74-1.05-1.08-1.54-1.79-1.47 1.5-2.51 1.95-4.42 1.95-2.25 0-4.01-1.39-4.01-4.17 0-2.18 1.18-3.66 2.86-4.39 1.46-.64 3.49-.76 5.04-.93v-.35c0-.64.05-1.4-.33-1.95-.32-.5-.94-.71-1.49-.71-1.01 0-1.91.52-2.13 1.59-.05.24-.22.47-.46.48l-2.57-.28c-.22-.05-.46-.22-.4-.55.59-3.13 3.42-4.07 5.95-4.07 1.29 0 2.98.34 3.99 1.32 1.29 1.2 1.17 2.81 1.17 4.55v4.13c0 1.24.51 1.79 1 2.46.17.24.21.53-.01.71-.54.46-1.5 1.29-2.03 1.77l-.01-.02M13.23 10.9c0 1.06.02 1.94-.51 2.88-.43.76-1.11 1.23-1.87 1.23-1.04 0-1.65-.79-1.65-1.97 0-2.31 2.07-2.72 4.03-2.72v.58zM20.16 19.54C18 21.14 14.82 22 12.1 22c-3.81 0-7.25-1.41-9.85-3.76-.2-.18-.02-.43.24-.29 2.79 1.63 6.24 2.6 9.81 2.6 2.41 0 5.07-.5 7.51-1.53.37-.16.68.24.35.52m.9-1.75c-.44-.5-2.16-.55-2.96-.28-.24.08-.28-.15-.06-.31 1.4-.98 3.7-.7 3.99-.36.28.35-.08 2.65-1.39 3.74-.19.16-.37.07-.29-.14.32-.66.99-2.16.71-2.65z"/>
                  </svg>
                  {t('buyOnAmazon')}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}