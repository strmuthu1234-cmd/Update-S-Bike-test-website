'use client';
import { useTranslations } from '@/contexts/LanguageContext';
import { getImage } from '@/utils/images';

export default function OurTeam() {
  const t = useTranslations('about.ourTeam');
  const members = t('members');

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            {t('title')}
          </h2>
          <div className="divider-emerald mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.isArray(members) && members.map((member) => (
            <div
              key={member.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-card hover:shadow-card-hover hover:border-primary-200 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={getImage(member.imageId)}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/40 to-transparent" />
              </div>
              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-gray-900 mb-0.5">{member.name}</h3>
                <p className="text-primary-600 text-sm font-semibold mb-2">{member.role}</p>
                <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
