'use client';
import { useTranslations, useLocale } from '@/contexts/LanguageContext';
import { getGermanGrade } from '@/utils/germanGrades';
import { getImage } from '@/utils/images';
import { getTrainer } from '@/utils/trainers';

export default function ExpertOpinion() {
  const t = useTranslations('homepage.expertOpinion');
  const locale = useLocale();
  const expertGrade = getGermanGrade(5, locale);
  const trainer = getTrainer('trainer-main');

  return (
    <section className="flex flex-col lg:flex-row min-h-[400px] lg:min-h-[600px] border-t border-b border-neutral-200">

      {/* Left: full-bleed image */}
      <div className="relative lg:w-1/2 h-[280px] sm:h-[380px] lg:h-auto overflow-hidden bg-neutral-200">
        <img
          src={getImage(trainer?.imageId)}
          alt={t('trainerImageAlt')}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        {/* Subtle bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:hidden" />
      </div>

      {/* Right: dark panel */}
      <div className="lg:w-1/2 bg-[#0D0D0D] flex items-center px-4 py-10 sm:px-8 sm:py-16 lg:px-16 xl:px-24 lg:py-20">
        <div className="max-w-lg w-full">

          {/* Eyebrow */}
          <span className="eyebrow-dark block mb-4 sm:mb-8">{t('eyebrow')}</span>

          {/* Giant quote mark */}
          <div
            className="text-neutral-700 font-serif leading-none select-none mb-2"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 1 }}
          >
            "
          </div>

          {/* Quote */}
          <blockquote className="text-white text-sm sm:text-base lg:text-xl xl:text-2xl font-light leading-relaxed mb-6 sm:mb-10">
            {t('testimonial')}
          </blockquote>

          {/* Attribution - stack vertically on mobile, row on sm+ */}
          <div className="border-t border-neutral-800 pt-8 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 sm:gap-6">
            <div className="text-center sm:text-left">
              <p className="text-white font-semibold text-base tracking-tight">{trainer?.name}</p>
              <p className="text-neutral-500 text-sm mt-1 tracking-wide">{trainer?.role?.[locale]} – {trainer?.credentials?.[locale]}</p>
            </div>

            {/* Stars + badge - center on mobile, right on sm+ */}
            <div className="flex flex-col items-center sm:items-end gap-2 flex-shrink-0 w-full sm:w-auto">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold border ${expertGrade.badgeClass}`}
                style={expertGrade.badgeStyle}
              >
                Note {expertGrade.note} ({expertGrade.label})
              </span>
              <span className="text-xs sm:text-[0.7rem] font-bold tracking-[0.18em] uppercase text-neutral-600 border border-neutral-700 px-3 py-1">
                {t('testedCount')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
