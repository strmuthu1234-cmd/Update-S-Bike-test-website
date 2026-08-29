import { notFound } from "next/navigation";
import BrandOverview from "@/components/brands/BrandOverview";
import ProductDescription from "@/components/brands/ProductDescription";
import ProductDetails from "@/components/brands/ProductDetails";
import ProsAndCons from "@/components/brands/ProsAndCons";
import TargetAudience from "@/components/brands/TargetAudience";
import ComparisonContext from "@/components/brands/ComparisonContext";
import FinalVerdict from "@/components/brands/FinalVerdict";
import UserFeedback from "@/components/brands/UserFeedback";
import BrandFAQ from "@/components/brands/BrandFAQ";
import ConclusionEvaluation from "@/components/brands/ConclusionEvaluation";
import { getBrand, getAllBrandSlugs } from "@/utils/products";

const LOCALE = "en";

export async function generateStaticParams() {
  return getAllBrandSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  const brand = getBrand(slug);

  if (!brand) {
    return {
      title: "Review Not Found",
      description: "The requested review page could not be found.",
    };
  }

  const override = brand.seo?.[LOCALE];

  return {
    title: override?.title || `${brand.name} ${brand.model} Review - Expert Testing & Analysis`,
    description: override?.description || brand.description[LOCALE],
    keywords: `${brand.name}, ${brand.model}, exercise bike review, fitness equipment test`,
    alternates: {
      canonical: `/reviews/${slug}`,
    },
    icons: {
      icon: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/logo/Exercise+Bikes+Test+Fav+1.png",
    },
  };
}

export default function ReviewPage({ params }) {
  const { slug } = params;
  const brand = getBrand(slug);

  if (!brand) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <BrandOverview brand={brand} />
      <ProductDescription brand={brand} />
      <ProductDetails brand={brand} />
      <ProsAndCons brand={brand} />
      <TargetAudience brand={brand} />
      <ComparisonContext brand={brand} />
      <FinalVerdict brand={brand} />
      <UserFeedback brand={brand} />
      <BrandFAQ brand={brand} />
      <ConclusionEvaluation brand={brand} />
    </div>
  );
}
