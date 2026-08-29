"use client";
import { useTranslations, useLocale } from "@/contexts/LanguageContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Link from "next/link";
import { getGermanGrade } from "@/utils/germanGrades";
import { getImage } from "@/utils/images";

const featuredProducts = [
  {
    id: "sportstech-sx175",
    brand: "Sportstech",
    model: "Sportstech SX175",
    imageId: "home.featuredProducts.sportstechSx175",
    rating: 4.7,
    isTestWinner: true,
    link: "https://www.sportstech.de/speedbike/sx175",
  },
  {
    id: "wenoker-exercise-bike",
    brand: "Wenoker",
    model: "Wenoker Exercise Bike",
    imageId: "home.featuredProducts.wenokerExerciseBike",
    rating: 3.0,
    isTestWinner: false,
    link: "#",
  },
  {
    id: "dmasun-ergometer",
    brand: "Dmasun",
    model: "DMASUN Quiet Ergometer",
    imageId: "home.featuredProducts.dmasunErgometer",
    rating: 2.8,
    isTestWinner: false,
    link: "#",
  },
  {
    id: "sportstech-x150",
    brand: "Sportstech",
    model: "Sportstech X150",
    imageId: "home.featuredProducts.sportstechX150",
    rating: 4.7,
    isTestWinner: true,
    link: "https://www.sportstech.de/ergometer/x150",
  },
  {
    id: "tretmann-home-trainer",
    brand: "Tretmann",
    model: "Tretmann Home Trainer Bicycle",
    imageId: "home.featuredProducts.tretmannHomeTrainer",
    rating: 3.2,
    isTestWinner: false,
    link: "#",
  },
  {
    id: "vannect-folding-bike",
    brand: "Vannect",
    model: "VANNECT Folding Exercise Bike",
    imageId: "home.featuredProducts.vannectFoldingBike",
    rating: 3.0,
    isTestWinner: false,
    link: "#",
  },
];

const StarRating = ({ rating, locale }) => {
  const grade = getGermanGrade(rating, locale);

  return (
    <div className="flex items-center">
      <span className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold border ${grade.badgeClass}`} style={grade.badgeStyle}>
        Note {grade.note} ({grade.label})
      </span>
    </div>
  );
};

export default function FeaturedProducts() {
  const t = useTranslations("homepage.featuredProducts");
  const locale = useLocale();

  return (
    <section id="featured-products" className="bg-[#F5F5F0] py-24 border-t border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-16">
          <div>
            <h2 className="heading-section text-neutral-900">
              {t("title")}
            </h2>
          </div>
          <Link href="/reviews">
            <span className="btn-primary text-xs py-3.5 px-8 flex-shrink-0">
              {t("viewAllCta")}
            </span>
          </Link>
        </div>

        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={2}
          slidesPerView={1}
          loop
          navigation
          pagination={{ clickable: true }}
          observer={true}
          observeParents={true}
          breakpoints={{
            768:  { slidesPerView: 2, slidesPerGroup: 2 },
            1024: { slidesPerView: 3, slidesPerGroup: 3 },
          }}
          className="pb-14"
        >
          {featuredProducts.map((item, index) => (
            <SwiperSlide key={`${item.id}-${index}`}>
              <div className="bg-white border border-neutral-200 hover:border-neutral-400 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.10)] flex flex-col overflow-hidden card-height group">

                {/* Image area */}
                <div className="relative bg-neutral-50 flex-shrink-0" style={{ height: '260px' }}>
                  {item.isTestWinner && (
                    <span className="absolute top-4 left-4 z-10 bg-neutral-900 text-white text-[0.55rem] font-bold tracking-[0.15em] uppercase px-2.5 py-1">
                      {t("testWinnerBadge")}
                    </span>
                  )}
                  <img
                    src={getImage(item.imageId)}
                    alt={`${item.brand} ${item.model}`}
                    className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow border-t border-neutral-100">
                  <div className="flex-grow">
                    <p className="text-[0.6rem] font-bold tracking-[0.18em] uppercase text-neutral-400 mb-2">{item.brand}</p>
                    <h3 className="text-lg font-bold text-neutral-900 tracking-tight mb-3">{item.model}</h3>
                    <StarRating rating={item.rating} locale={locale} />
                  </div>
                  <div className="mt-6 pt-5 border-t border-neutral-100">
                    <a
                      href={item.link}
                      target={item.link !== "#" ? "_blank" : "_self"}
                      rel={item.link !== "#" ? "noopener noreferrer" : ""}
                      className="block w-full bg-neutral-900 hover:bg-neutral-700 text-white text-center py-3.5 text-[0.65rem] font-bold tracking-[0.18em] uppercase transition-colors duration-200"
                    >
                      {t("buyNow")}
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
