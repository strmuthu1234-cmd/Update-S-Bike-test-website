"use client";
import React, { useRef, Suspense } from "react";
import { useLocale, useTranslations } from "@/contexts/LanguageContext";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Award } from "lucide-react";
import { getGermanGrade } from "@/utils/germanGrades";
import { getImage } from "@/utils/images";
import { getProduct } from "@/utils/products";
import comparisons from "@/data/comparisons.json";

// ── MOBILE CARD ──────────────────────────────────────────────────────────────
function MobileCard({ product, locale, isWinner, readReviewLabel, basePath, featureRowsData }) {
  const hasBadge = product.badge?.[locale];
  const grade = getGermanGrade(product.rating, locale);

  return (
    <div
      className={`bg-white rounded-2xl border overflow-visible relative ${
        isWinner
          ? "border-primary-400 ring-2 ring-primary-100"
          : "border-gray-200"
      }`}
    >
      {/* Badge - absolute top-left, exactly like desktop */}
      {hasBadge && (
        <div className="absolute top-2 left-2 bg-green-600 text-white text-[11px] px-3 py-1 rounded-full font-semibold tracking-wide z-10 whitespace-nowrap">
          {product.badge[locale]}
        </div>
      )}

      {/* Award icon - absolute top-right, exactly like desktop */}
      {isWinner && (
        <div className="absolute -top-2 -right-2 bg-green-600 text-white p-1 rounded-full z-10">
          <Award className="w-4 h-4" />
        </div>
      )}

      {/* Product image - pt-10 gives space so badge doesn't overlap image */}
      <div className="w-full flex items-center justify-center bg-gray-50 pt-10 pb-4 px-6 rounded-t-2xl">
        <img
          src={getImage(product.imageId)}
          alt={`${product.brand} ${product.model}`}
          className="h-28 w-auto object-contain"
        />
      </div>

      {/* Name + Stars */}
      <div className="text-center px-4 pt-3 pb-4">
        <h3 className="font-bold text-[17px] text-gray-900 mb-2 leading-tight">
          {product.brand} {product.model}
        </h3>
        <div className="flex items-center justify-center">
          <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm border ${grade.badgeClass}`} style={grade.badgeStyle}>
            Note {grade.note} ({grade.label})
          </span>
        </div>
      </div>

      {/* Spec rows */}
      <div className="border-t border-gray-100 mx-4">
        {featureRowsData.map((feature, i) => (
          <div
            key={feature.key}
            className={`flex justify-between items-start py-3 gap-4 ${
              i < featureRowsData.length - 1 ? "border-b border-gray-100" : ""
            }`}
          >
            <span className="text-[13px] text-gray-500 font-medium flex-shrink-0">
              {feature.label[locale]}
            </span>
            <span className="text-[13px] text-gray-800 text-right leading-snug font-normal">
              {product.comparisonFeatures[feature.key]?.[locale]}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-4 py-4">
        <Link
          href={`${basePath}/reviews/${product.id}`}
          className="w-full block text-center py-3 rounded-xl font-bold text-sm bg-primary-600 text-white hover:bg-primary-700 transition-colors"
        >
          {readReviewLabel}
        </Link>
      </div>
    </div>
  );
}

// ── MAIN PAGE ────────────────────────────────────────────────────────────────
function ReviewsContent() {
  const locale = useLocale();
  const t = useTranslations('reviews');
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const category = categoryParam && comparisons[categoryParam] ? categoryParam : "amateur";
  const tableRef = useRef(null);

  const comparison = comparisons[category];
  const walkingPadsData = comparison.productIds.map((id) => getProduct(id)).filter(Boolean);

  const renderStars = (rating) => {
    const grade = getGermanGrade(rating, locale);

    return (
      <div className="flex items-center justify-center">
        <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm border ${grade.badgeClass}`} style={grade.badgeStyle}>
          Note {grade.note} ({grade.label})
        </span>
      </div>
    );
  };

  const getBasePath = () => (locale === "de" ? "/de" : "");

  const activeFeatureRows = comparison.featureRows;
  const isWinner = (id) => id === comparison.winnerProductId;

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative treadmill-bacgroundimage">
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-black/50 to-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
          <div className="text-center py-14 sm:py-20 text-white">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6 drop-shadow-lg leading-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-base sm:text-xl md:text-2xl max-w-3xl mx-auto text-white/90 drop-shadow px-2">
              {t('heroSubtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-white border-b border-gray-100 shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-3 py-3 sm:py-4">
            <Link
              href={`${getBasePath()}/reviews/?category=amateur`}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                category === "amateur"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {comparisons.amateur.name[locale]}
            </Link>
            <Link
              href={`${getBasePath()}/reviews/?category=advanced`}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                category === "advanced"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {comparisons.advanced.name[locale]}
            </Link>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-8 sm:py-12">
        <div className="min-h-screen bg-primary-50 px-3 sm:px-4 lg:px-6 py-6">
          <div className="max-w-8xl mx-auto">

            {/* ── MOBILE CARDS (< 768px) ── */}
            <div className="md:hidden space-y-4 px-1 pt-2">
              {walkingPadsData.map((product) => (
                <MobileCard
                  key={product.id}
                  product={product}
                  locale={locale}
                  isWinner={isWinner(product.id)}
                  readReviewLabel={t('readReview')}
                  basePath={getBasePath()}
                  featureRowsData={activeFeatureRows}
                />
              ))}

              {/* Mobile recommendation strip */}
              <div className="bg-white rounded-2xl border border-primary-200 p-5 mt-4">
                <h3 className="text-base font-bold text-primary-700 mb-2">
                  {comparison.recommendation.title[locale]}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {comparison.recommendation.text[locale]}
                </p>
              </div>
            </div>

            {/* ── DESKTOP TABLE (>= 768px) ── */}
            <div className="hidden md:block bg-white rounded-2xl shadow-card overflow-hidden border border-gray-100">
              <div className="w-full relative">
                <div className="w-full overflow-x-auto" ref={tableRef}>
                  <table className="border-collapse w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        <th className="sticky left-0 z-30 bg-gray-50 border-r border-gray-200 w-[260px] p-3 text-center font-semibold text-gray-700">
                          <span className="text-lg">{t('modelLabel')}</span>
                        </th>
                        {walkingPadsData.map((product) => (
                          <th key={product.id} className="p-2 text-center align-top w-[300px] bg-white">
                            <div
                              className={`relative bg-white rounded-2xl p-4 shadow-sm border transition-all duration-300 ${
                                isWinner(product.id)
                                  ? "border-primary-400 ring-1 ring-primary-100"
                                  : "border-gray-100 hover:border-primary-200"
                              }`}
                            >
                              {isWinner(product.id) && product.badge?.[locale] && (
                                <>
                                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full font-semibold z-10">
                                    {product.badge[locale]}
                                  </div>
                                  <div className="absolute -top-2 -right-2 bg-green-600 text-white p-1 rounded-full">
                                    <Award className="w-4 h-4" />
                                  </div>
                                </>
                              )}
                              <div className="pt-2">
                                <div className="w-full h-32 mb-4 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
                                  <img
                                    src={getImage(product.imageId)}
                                    alt={`${product.brand} ${product.model}`}
                                    className="max-w-full max-h-full object-contain"
                                  />
                                </div>
                                <h2 className="font-bold text-base mb-3 text-gray-900 leading-tight h-[70px]">
                                  {product.brand} {product.model}
                                </h2>
                                <div className="mb-3">{renderStars(product.rating)}</div>
                                <Link
                                  href={`${getBasePath()}/brand/${product.id}`}
                                  className="inline-block w-full text-center py-2 px-3 rounded-xl font-semibold text-sm transition-colors bg-primary-600 text-white hover:bg-primary-700"
                                >
                                  {t('readReview')}
                                </Link>
                              </div>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {activeFeatureRows.map((feature, index) => (
                        <tr
                          key={feature.key}
                          className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} border-t border-gray-100`}
                        >
                          <td className="sticky left-0 z-20 bg-gray-50 border-r border-gray-200 w-[260px] p-4 font-semibold text-gray-700">
                            <span className="text-base">{feature.label[locale]}</span>
                          </td>
                          {walkingPadsData.map((product) => (
                            <td
                              key={product.id}
                              className={`p-4 text-center text-base w-[300px] ${
                                isWinner(product.id)
                                  ? "bg-primary-50 text-primary-700 font-medium"
                                  : "text-gray-600"
                              }`}
                            >
                              {product.comparisonFeatures[feature.key]?.[locale]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Desktop recommendation strip */}
                <div className="bg-primary-50 p-6 border-t border-primary-100">
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-primary-700 mb-2">
                      {comparison.recommendation.title[locale]}
                    </h3>
                    <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                      {comparison.recommendation.text[locale]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white text-gray-600 flex items-center justify-center p-8">
          Loading...
        </div>
      }
    >
      <ReviewsContent />
    </Suspense>
  );
}
