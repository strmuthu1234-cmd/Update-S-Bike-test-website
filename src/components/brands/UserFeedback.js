'use client';
import { useTranslations, useLocale } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { getGermanGrade } from '@/utils/germanGrades';

const StarRating = ({ rating, locale }) => {
  const grade = getGermanGrade(rating, locale);

  return (
    <div className="flex items-center">
      <span
        className={`rounded-full px-2.5 py-1 text-xs font-semibold border ${grade.badgeClass}`}
        style={grade.badgeStyle}
      >
        Note {grade.note} ({grade.label})
      </span>
    </div>
  );
};

export default function UserFeedback({ brand }) {
  const t = useTranslations('brands');
  const locale = useLocale();
  const userFeedback = brand?.userFeedback?.[locale] || brand?.userFeedback?.en || [];

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full mb-5">
            {t('reviewsEyebrow')}
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t('userFeedback')}
          </h2>
          <div className="divider-emerald mt-4"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-4">
          {userFeedback.map((feedback) => (
            <div key={feedback.id} className="bg-white border border-gray-100 rounded-2xl shadow-card hover:shadow-card-hover hover:border-primary-200 transition-all duration-300 overflow-hidden">
              <div className="p-4 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm">
                      {feedback.avatar}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-semibold text-gray-900 text-sm">
                        {feedback.name}
                      </h4>
                      <span className="text-xs text-gray-400 flex-shrink-0 ml-2">
                        {feedback.date}
                      </span>
                    </div>
                    <StarRating rating={feedback.rating} locale={locale} />
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed text-sm mt-4">
                  {feedback.comment}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
