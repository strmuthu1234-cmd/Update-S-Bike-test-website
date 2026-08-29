'use client';
import { useTranslations } from '@/contexts/LanguageContext';

// Presentational styling only (icon/colors) - keyed by the same stable `id` as
// each card's content in src/content/{en,de}/about.json (reviewStandards.cards).
const cardStyles = {
  resistanceTesting:      { icon: '⚡', bg: 'bg-amber-50',   border: 'border-amber-100',   iconBg: 'bg-amber-100' },
  structuralDurability:   { icon: '🔧', bg: 'bg-blue-50',    border: 'border-blue-100',    iconBg: 'bg-blue-100' },
  userFeedbackIntegration:{ icon: '💬', bg: 'bg-primary-50', border: 'border-primary-100', iconBg: 'bg-primary-100' },
  expertValidation:       { icon: '✓',  bg: 'bg-purple-50',  border: 'border-purple-100',  iconBg: 'bg-purple-100' },
  transparentDataDriven:  { icon: '📈', bg: 'bg-primary-50', border: 'border-primary-100', iconBg: 'bg-primary-100' },
  regularUpdates:         { icon: '🔃', bg: 'bg-primary-50', border: 'border-primary-100', iconBg: 'bg-primary-100' },
};

export default function ReviewStandards() {
  const t = useTranslations('about.reviewStandards');
  const cards = t('cards');

  return (
    <section className="py-24 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t('title')}
          </h2>
          <div className="divider-emerald mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.isArray(cards) && cards.map((card) => {
            const style = cardStyles[card.id] || {};
            return (
              <div
                key={card.id}
                className={`${style.bg} border ${style.border} rounded-2xl p-8 shadow-card hover:shadow-card-hover hover:border-primary-200 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className={`w-14 h-14 ${style.iconBg} rounded-2xl flex items-center justify-center text-2xl mb-6 shadow-sm`}>
                  {style.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {card.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {card.content}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
