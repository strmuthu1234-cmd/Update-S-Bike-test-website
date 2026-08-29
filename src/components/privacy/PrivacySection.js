'use client';
import { useTranslations } from '@/contexts/LanguageContext';

export default function PrivacySection() {
  const t = useTranslations('legal.privacy');
  const sections = t('sections');

  return (
    <>
      {/* Hero Section */}
      <section className="relative w-full py-28 sm:py-36 bg-primary-herobg text-white overflow-hidden">

        {/* Decorative Background Circles */}
        <div className="absolute inset-0 pointer-events-none">
          <svg
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="20%" cy="30%" r="200" fill="rgba(59, 130, 246, 0.05)" />
            <circle cx="80%" cy="70%" r="300" fill="rgba(59, 130, 246, 0.06)" />
          </svg>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 drop-shadow-sm">
            {t('heroTitle')}
          </h1>
        </div>
      </section>

      {/* Content Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <aside className="md:col-span-1 border p-6 rounded shadow-sm">
            <h2 className="text-xl text-black mb-4">{t('tocLabel')}</h2>
            <ul className="space-y-2 text-blue-600 text-sm">
              {Array.isArray(sections) && sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="hover:underline text-md text-base/8">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-10">
            <div className="text-sm text-gray-600 italic">{t('effectiveDate')}</div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{t('introTitle')}</h2>
              {(t('introParagraphs') || []).map((para, idx) => (
                <p key={idx} className="text-gray-700 text-base mb-2">
                  {para}
                </p>
              ))}
            </div>

            {Array.isArray(sections) && sections.map((section) => (
              <div key={section.id} id={section.id}>
                <h2 className="text-lg font-bold text-gray-900 mb-3">{section.title}</h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="text-gray-700 text-base mb-4 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
