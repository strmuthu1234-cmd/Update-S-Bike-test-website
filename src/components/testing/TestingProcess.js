"use client";
import { useState } from "react";
import {
  CheckCircle,
  Zap,
  Shield,
  TrendingUp,
  Volume2,
  Heart,
  Award,
  Calendar,
  User,
  Sparkles,
  BadgeCheck,
  Wifi,
  Dumbbell,
  Activity,
} from "lucide-react";
import FAQ from "@/components/guide/FAQ";
import { getGermanGrade } from "@/utils/germanGrades";
import { useLocale, useTranslations } from "@/contexts/LanguageContext";
import { getImage } from "@/utils/images";
import { getTrainer } from "@/utils/trainers";
import products from "@/data/products.json";

const ICONS = { CheckCircle, Zap, Shield, TrendingUp, Volume2, Heart, Award, Calendar, User, Sparkles, BadgeCheck, Wifi, Dumbbell, Activity };

const TEST_CATEGORY_ICONS = {
  "Speed & Resistance": Zap,
  "Durability": Shield,
  "Noise": Volume2,
  "Comfort": Heart,
  "Tech & App": Zap,
};

const brandSlugs = Object.keys(products);

function interpolate(str, vars) {
  if (!str) return str;
  return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), str);
}

export default function TestingProcessPage() {
  const locale = useLocale();
  const t = useTranslations('testing');
  const [activeSlug, setActiveSlug] = useState(brandSlugs[0]);
  const brand = products[activeSlug];
  const brandData = brand?.testing;
  const trainer = getTrainer('trainer-main');
  const trainerName = trainer?.name || '';
  const brandLabel = `${brand.brand} ${brand.model}`;
  const overallGrade = getGermanGrade(brandData?.overallScore ?? 0, locale);

  const renderStars = (ratingStr) => {
    const rating = parseFloat(ratingStr);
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

  const getStatusColor = (status) => {
    switch (status) {
      case "Passed":
      case "Bestanden":
        return "text-emerald-700 bg-emerald-50 border border-emerald-200";
      case "Limited":
        return "text-amber-700 bg-amber-50 border border-amber-200";
      default:
        return "text-gray-600 bg-gray-100 border border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="hero-bg text-white">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-16">
            <h1 className="text-xl md:text-5xl font-black mb-6">
              {t('heroTitle')}
            </h1>
            <p className="text-md md:text-lg lg:text-xl text-primary-100/80 max-w-3xl mx-auto leading-relaxed">
              {interpolate(t('heroIntro'), { trainerName })}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src={getImage(trainer?.imageId)}
                alt={trainerName}
                className="rounded-lg shadow-lg w-96 h-96 object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-white/90 text-sm md:text-lg leading-relaxed mb-4">
                  {interpolate(t('heroParagraph1'), { trainerName })}
                </p>
                <p className="text-primary-100/80">
                  {t('heroParagraph2')}
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-primary-300" />
                  <span className="font-semibold text-white">{t('certificationTitle')}</span>
                </div>
                <p className="text-primary-100/80 text-sm">
                  {t('certificationText')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Selection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-3">
            {t('sectionTitle')}
          </h2>
          <div className="divider-emerald mt-4 mb-4"></div>
          <p className="text-lg text-gray-500">
            {t('sectionSubtitle')}
          </p>
        </div>

        {/* Brand Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {brandSlugs.map((slug) => (
            <button
              key={slug}
              onClick={() => setActiveSlug(slug)}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 border text-sm ${
                activeSlug === slug
                  ? "bg-primary-600 text-white border-primary-600 shadow-emerald-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary-400 hover:text-gray-900 shadow-sm"
              }`}
            >
              {products[slug].brand} {products[slug].model}
            </button>
          ))}
        </div>

        {brandData && (
          <div className="space-y-8">
            {/* Brand Overview Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
              <div className="bg-primary-600 px-6 py-4 md:py-8">
               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                    <h2 className="text-xl md:text-2xl font-bold text-white">{brandLabel} {t('detailsLabel')}</h2>
                    <div className="flex items-center space-x-4 w-full sm:w-auto justify-center sm:justify-end mt-2 sm:mt-0">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(brandData.status?.[locale])}`}>
                        {brandData.status?.[locale]}
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${overallGrade.badgeClass}`}
                        style={overallGrade.badgeStyle}
                      >
                        Note {overallGrade.note} ({overallGrade.label})
                      </span>
                    </div>
                  </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="flex justify-center">
                    <img
                      src={getImage(brandData.imageId)}
                      alt={brandLabel}
                      className="rounded-xl shadow-card max-w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('keyFeaturesLabel')}</h3>
                    {brandData.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-3 bg-primary-50 rounded-xl border border-primary-100">
                        <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-700 text-sm leading-relaxed">{feature[locale]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Test Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(brandData.tests).map(([test, data]) => {
                const IconComponent = TEST_CATEGORY_ICONS[test] || ICONS[data.icon] || Zap;
                return (
                  <div key={test} className="bg-white rounded-2xl border border-gray-100 shadow-card hover:border-primary-300 hover:shadow-card-hover transition-all duration-200">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-primary-100 rounded-xl">
                            <IconComponent className="w-6 h-6 text-primary-600" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">{test} {t('testLabel')}</h3>
                        </div>
                        <div className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(data.status?.[locale])}`}>
                          {data.status?.[locale]}
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm mb-4 leading-relaxed">{data.description?.[locale]}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {renderStars(data.rating?.[locale])}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Individual Review Section */}
            {brandData.individualReview && (
              <div className="mt-16 space-y-8">
                <div className="bg-gradient-to-r from-primary-700 to-primary-800 rounded-xl p-8 text-white">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-xl md:text-3xl font-bold mb-2">
                        {brandData.individualReview.title?.[locale]}
                      </h2>
                      <div className="flex items-center space-x-4 text-primary-100">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{brandData.individualReview.publishDate?.[locale]}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{brandData.individualReview.author?.[locale]}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                      <div className="flex items-center space-x-2">
                        <BadgeCheck className="w-5 h-5" />
                        <span className="font-bold text-sm md:text-lg">{brandData.individualReview.verdict?.[locale]}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {brandData.individualReview.mainDescription?.[locale]}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {brandData.individualReview.test?.[locale]}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {brandData.individualReview.testFindings?.[locale]}
                      </p>
                       {brandData.individualReview.performanceNote && (
                        <p className="text-gray-600 leading-relaxed mb-4">{brandData.individualReview.performanceNote[locale]}</p>
                      )}
                      {brandData.individualReview.specialFeature && (
                        <p className="text-gray-600 leading-relaxed mb-4">
                          <strong className="text-gray-900">{t('specialFeatureLabel')}: </strong>
                          {brandData.individualReview.specialFeature[locale]}
                        </p>
                      )}
                      <p className="text-gray-900 font-semibold">
                        <strong>{t('conclusionLabel')}: </strong>
                        {brandData.individualReview.conclusion?.[locale]}
                      </p>
                    </div>

                    {brandData.individualReview.testCriteria && (
                      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                          {t('testCriteriaLabel')}
                        </h3>
                        <div className="space-y-3">
                          {Object.entries(brandData.individualReview.testCriteria).map(([criteria, data]) => {
                            const criteriaGrade = getGermanGrade(data.rating, locale);

                            return (
                              <div key={criteria} className="border-b border-gray-100 pb-3 last:border-0">
                                <div className="flex items-start justify-between gap-4">
                                  <div>
                                    <h4 className="font-semibold text-gray-900">{criteria}</h4>
                                    <p className="text-sm text-gray-500">{data.description?.[locale]}</p>
                                  </div>
                                  <span
                                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold border ${criteriaGrade.badgeClass}`}
                                    style={criteriaGrade.badgeStyle}
                                  >
                                    Note {criteriaGrade.note} ({criteriaGrade.label})
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-1 space-y-6">
                    {brandData.individualReview.extras && (
                      <div className="bg-primary-50 rounded-2xl border border-primary-200 p-6">
                        <h3 className="text-lg font-bold text-primary-700 mb-3">{t('extrasLabel')}</h3>
                        <ul className="space-y-2">
                          {brandData.individualReview.extras.map((extra, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <Sparkles className="w-4 h-4 text-primary-600" />
                              <span className="text-primary-700">{extra[locale]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {brandData.individualReview.suitableFor && (
                      <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                        <h3 className="text-lg font-bold text-emerald-700 mb-3">{t('suitableForLabel')}</h3>
                        <p className="text-emerald-700">{brandData.individualReview.suitableFor[locale]}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Winner / Premium-choice note (only present for select products) */}
            {brandData.winnerNote && (
              <div className="bg-primary-50 border border-primary-200 rounded-2xl p-6 mt-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary-100 rounded-xl">
                    <Award className="w-8 h-8 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary-700">
                      {brandData.winnerNote.title[locale]}
                    </h4>
                    <p className="text-primary-600">
                      {brandData.winnerNote.subtitle[locale]}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {brandData.winnerNote.body[locale]}{' '}
                  <strong>Note {overallGrade.note} ({overallGrade.label})</strong>.
                </p>
              </div>
            )}

            {/* ✅ DYNAMIC Buying Guide Section - per brand */}
            {brandData.buyingGuide && (
              <div className="bg-primary-50 rounded-2xl p-8 mt-12 border border-primary-100">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                      <CheckCircle className="w-8 h-8 text-primary-600" />
                    </div>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                      {interpolate(t('buyingGuideTitle'), { brand: brandLabel })}
                    </h2>
                    <p className="text-lg text-gray-500">
                      {interpolate(t('buyingGuideSubtitle'), { brand: brandLabel })}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {brandData.buyingGuide.map((item, idx) => {
                      const IconComponent = ICONS[item.icon] || Zap;
                      return (
                        <div
                          key={idx}
                          className={`bg-white rounded-xl p-6 border border-gray-100 hover:border-primary-300 shadow-sm transition-colors ${
                            item.fullWidth ? "md:col-span-2" : ""
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0">
                              <div className={`w-10 h-10 ${item.color?.en} rounded-xl flex items-center justify-center`}>
                                <IconComponent className={`w-5 h-5 ${item.iconColor?.en}`} />
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">{item.title?.[locale]}</h4>
                              <p className="text-sm text-gray-500">{item.description?.[locale]}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <p className="text-gray-600 leading-relaxed">
                      <strong className="text-gray-900">{interpolate(t('beforeInvestingLabel'), { brand: brandLabel })}: </strong>
                      {brandData.closingNote?.[locale]}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Trainer Quote */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-card p-6 mt-8">
              <div className="flex items-start space-x-4">
                <img
                  src={getImage(trainer?.imageId)}
                  alt={trainerName}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-primary-300"
                />
                <div>
                  <blockquote className="text-gray-600 italic mb-3 leading-relaxed">
                    "{t('trainerQuote')}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-gray-900">{trainerName}</div>
                    <div className="text-sm text-gray-500">{t('trainerCredentials')}</div>
                    <div className="text-sm text-gray-400">{t('trainerTestedCount')}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <FAQ />
    </div>
  );
}
