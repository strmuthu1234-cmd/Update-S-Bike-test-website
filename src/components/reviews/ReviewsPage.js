"use client";
import React, { useState, useRef, useEffect, Suspense } from "react";
import { useLocale } from "@/contexts/LanguageContext";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Award } from "lucide-react";
import GermanGradeLegend from "@/components/ratings/GermanGradeLegend";
import { getGermanGrade } from "@/utils/germanGrades";

const allWalkingPadsData = [
  {
    id: "sportstech SX175",
    brand: "Sportstech",
    model: "SX175",
    slug: "sportstechSX175",
    rating: 4.7,
    category: "both",
    badge: { en: "Test Winner 2026", de: "Testsieger 2026" },
    badgeColor: "bg-green-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Sportstech+sx175+model.png",
    price: "599.00",
    originalPrice: null,
    features: {
      display: { en: "LED Knob Display + Tablet Holder", de: "LED-Drehregler + Tablet-Halterung" },
      flywheelWeightSpec: { en: "4 kg", de: "4 kg" },
      resistanceSystem: { en: "Stepless Magnetic (Knob)", de: "Stufenlos magnetisch (Drehregler)" },
      noiseLevel: { en: "Very quiet, no friction", de: "Sehr leise, keine Reibung" },
      weight: { en: "120 kg", de: "120 kg" },
      appCompatible: { en: "Sportstech Live + Kinomap", de: "Sportstech Live + Kinomap" },
      valueForMoney: { en: "★ Best value · <€300 · no subscription", de: "★ Bestes Preis-Leistungs-Verhältnis · <300 € · kein Abo" },
      assemblySetup: { en: "~45 min · video guide", de: "~45 Min · Videoanleitung" },
      warranty: { en: "2 yr + 24/7 support", de: "2 Jahre + 24/7-Support" },
    },
  },
  {
    id: "peloton bike",
    brand: "Wenoker",
    model: "Exercise Bike Ergometer",
    slug: "wenoker",
    rating: 3.0,
    category: "advanced",
    badge: { en: "", de: "" },
    badgeColor: "bg-blue-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Wenoker_model.png",
    price: "299.00",
    originalPrice: "349.00",
    features: {
      display: { en: "LCD + Device Holder", de: "LCD + Geräte-Halterung" },
      flywheelWeightSpec: { en: "Not stated", de: "Nicht angegeben" },
      resistanceSystem: { en: "Stepless Magnetic", de: "Stufenlos magnetisch" },
      noiseLevel: { en: "~30 dB", de: "~30 dB" },
      weight: { en: "~159 kg", de: "~159 kg" },
      appCompatible: { en: "Kinomap", de: "Kinomap" },
      valueForMoney: { en: "Budget · no subscription", de: "Budget · kein Abo" },
      assemblySetup: { en: "~20–30 min", de: "~20–30 Min" },
      warranty: { en: "12 months", de: "12 Mon." },
    },
  },
  {
    id: "nordictrack",
    brand: "MERACH",
    model: "Exercise Bike (S29 Series)",
    slug: "merach",
    rating: 3.1,
    category: "advanced",
    badge: { en: "", de: "" },
    badgeColor: "bg-purple-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Merach_exercise_model.png",
    price: "449.00",
    originalPrice: "499.00",
    features: {
      display: { en: "LED Monitor + Tablet Holder", de: "LED-Monitor + Tablet-Halterung" },
      flywheelWeightSpec: { en: "Not stated", de: "Nicht angegeben" },
      resistanceSystem: { en: "Magnetic, 0–100%", de: "Magnetisch, 0–100 %" },
      noiseLevel: { en: "<25 dB", de: "<25 dB" },
      weight: { en: "136 kg", de: "136 kg" },
      appCompatible: { en: "MERACH app + FantomFite", de: "MERACH-App + FantomFite" },
      valueForMoney: { en: "Budget · free app", de: "Budget · kostenlose App" },
      assemblySetup: { en: "~30 min", de: "~30 Min" },
      warranty: { en: "12 months", de: "12 Mon." },
    },
  },
  {
    id: "Wahoo bike",
    brand: "Toputure",
    model: "Exercise Bike — Shock Absorption Ergometer",
    slug: "Toputure",
    rating: 3.1,
    category: "advanced",
    badge: { en: "", de: "" },
    badgeColor: "bg-orange-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Toputure_model.png",
    price: "399.00",
    originalPrice: null,
    features: {
      display: { en: "LCD + Tablet Holder", de: "LCD + Tablet-Halterung" },
      flywheelWeightSpec: { en: "15 kg", de: "15 kg" },
      resistanceSystem: { en: "Magnetic 0–100% + Brake", de: "Magnetisch 0–100 % + Bremse" },
      noiseLevel: { en: "<25 dB", de: "<25 dB" },
      weight: { en: "150–160 kg", de: "150–160 kg" },
      appCompatible: { en: "FitShow / Zwift / Kinomap", de: "FitShow / Zwift / Kinomap" },
      valueForMoney: { en: "Budget · no subscription", de: "Budget · kein Abo" },
      assemblySetup: { en: "~20 min", de: "~20 Min" },
      warranty: { en: "24 mo + lifetime", de: "24 Mon. + lebenslang" },
    },
  },
  {
    id: "Garmin Bike",
    brand: "DMASUN",
    model: "Quiet Ergometer Home Trainer",
    slug: "dmasun",
    rating: 2.8,
    category: "advanced",
    badge: { en: "", de: "" },
    badgeColor: "bg-teal-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Dmasun_model.png",
    price: "379.00",
    originalPrice: "429.00",
    features: {
      display: { en: "LCD + Tablet Holder", de: "LCD + Tablet-Halterung" },
      flywheelWeightSpec: { en: "15 kg", de: "15 kg" },
      resistanceSystem: { en: "Magnetic, 100 Levels", de: "Magnetisch, 100 Stufen" },
      noiseLevel: { en: "<20 dB", de: "<20 dB" },
      weight: { en: "160 kg", de: "160 kg" },
      appCompatible: { en: "None", de: "Keine" },
      valueForMoney: { en: "Budget · no subscription", de: "Budget · kein Abo" },
      assemblySetup: { en: "~20–30 min", de: "~20–30 Min" },
      warranty: { en: "36 months", de: "36 Mon." },
    },
  },
  {
    id: "sportstech X150",
    brand: "Sportstech",
    model: "X150",
    slug: "sportstechX150",
    rating: 4.7,
    category: "both",
    badge: { en: "Test Winner 2026", de: "Testsieger 2026" },
    badgeColor: "bg-green-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Sportstech+X150+model.png",
    price: "599.00",
    originalPrice: null,
    features: {
      type: { en: "3-in-1 Foldable (Upright / Recumbent / Power Ropes)", de: "3-in-1 faltbar (Upright / Liege / Power-Ropes)" },
      foldedSize: { en: "55 × 55 cm folded", de: "55 × 55 cm gefaltet" },
      resistance: { en: "8-Level Manual Magnetic", de: "8-stufig manuell magnetisch" },
      flywheelMass: { en: "4 kg", de: "4 kg" },
      weight: { en: "120 kg", de: "120 kg" },
      display: { en: "3.5″ LCD — time, speed, distance, calories, pulse", de: "3,5″ LCD — Zeit, Geschwindigkeit, Distanz, Kalorien, Puls" },
      calorieTracking: { en: "Real-time + App", de: "Echtzeit + App" },
      bluetoothSpec: { en: "Yes", de: "Ja" },
      liveStreaming: { en: "Sportstech Live, Kinomap, Zwift", de: "Sportstech Live, Kinomap, Zwift" },
    },
  },
  {
    id: "Ultrasport",
    brand: "Tretmann",
    model: "Home Trainer Bicycle Folding",
    slug: "Tretmann",
    rating: 3.2,
    category: "amateur",
    // badge: { en: "Test Winner 2025", de: "Testsieger 2025" },
    badgeColor: "bg-green-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Tretmann_model.png",
    price: "599.00",
    originalPrice: null,
    features: {
      type: { en: "Foldable Upright X-Bike", de: "Faltbares Upright-X-Bike" },
      foldedSize: { en: "Foldable (Quick-Up)", de: "Faltbar (Quick-Up)" },
      resistance: { en: "16-Level Manual Magnetic", de: "16-stufig manuell magnetisch" },
      flywheelMass: { en: "2.5 kg", de: "2,5 kg" },
      weight: { en: "150 kg", de: "150 kg" },
      display: { en: "LCD — time, speed, distance, calories, pulse", de: "LCD — Zeit, Geschwindigkeit, Distanz, Kalorien, Puls" },
      calorieTracking: { en: "Display only", de: "Nur Anzeige" },
      bluetoothSpec: { en: "No", de: "Nein" },
      liveStreaming: { en: "None", de: "Keine" },
    },
  },
  {
    id: "Sportplus",
    brand: "MERACH",
    model: "4-in-1 Exercise Bike",
    slug: "merach4in1",
    rating: 2.9,
    category: "amateur",
    // badge: { en: "Test Winner 2025", de: "Testsieger 2025" },
    badgeColor: "bg-green-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Merach_model.png",
    price: "599.00",
    originalPrice: null,
    features: {
      type: { en: "4-in-1 Foldable (Upright / Recumbent / Arm+Back Bands)", de: "4-in-1 faltbar (Upright / Liege / Arm+Rücken-Bänder)" },
      foldedSize: { en: "Foldable, compact", de: "Faltbar, kompakt" },
      resistance: { en: "16-Level Manual Magnetic", de: "16-stufig manuell magnetisch" },
      flywheelMass: { en: "Light (not specified)", de: "Leicht (nicht angegeben)" },
      weight: { en: "136 kg", de: "136 kg" },
      display: { en: "LCD + Tablet Holder — time, speed, distance, calories, pulse", de: "LCD + Tablet-Halterung — Zeit, Geschwindigkeit, Distanz, Kalorien, Puls" },
      calorieTracking: { en: "Display + App", de: "Anzeige + App" },
      bluetoothSpec: { en: "Yes", de: "Ja" },
      liveStreaming: { en: "MERACH app + FantomFite", de: "MERACH-App + FantomFite" },
    },
  },
  {
    id: "DOMYOS",
    brand: "Toputure",
    model: "Exercise Bike Ergometer",
    slug: "toputureErgometer",
    rating: 2.6,
    category: "amateur",
    // badge: { en: "Test Winner 2025", de: "Testsieger 2025" },
    badgeColor: "bg-green-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Toputure_model.png",
    price: "599.00",
    originalPrice: null,
    features: {
      type: { en: "Fixed Indoor Spin Bike", de: "Festes Indoor-Spinning-Bike" },
      foldedSize: { en: "Not foldable", de: "Nicht faltbar" },
      resistance: { en: "Electromagnetic, Stepless 0–100%", de: "Elektromagnetisch, stufenlos 0–100 %" },
      flywheelMass: { en: "15 kg", de: "15 kg" },
      weight: { en: "150 kg", de: "150 kg" },
      display: { en: "LCD / Touch-LED + Tablet Holder — time, speed, distance, calories, pulse", de: "LCD / Touch-LED + Tablet-Halterung — Zeit, Geschwindigkeit, Distanz, Kalorien, Puls" },
      calorieTracking: { en: "Display + App", de: "Anzeige + App" },
      bluetoothSpec: { en: "Yes", de: "Ja" },
      liveStreaming: { en: "Zwift, Kinomap, Z-Sport, FitShow", de: "Zwift, Kinomap, Z-Sport, FitShow" },
    },
  },
  {
    id: "AsVIVA",
    brand: "VANNECT",
    model: "Folding Exercise Bike",
    slug: "vannect",
    rating: 3.0,
    category: "amateur",
    // badge: { en: "Test Winner 2025", de: "Testsieger 2025" },
    badgeColor: "bg-green-500",
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/model/Vannect_model.png",
    price: "599.00",
    originalPrice: null,
    features: {
      type: { en: "Foldable X-Bike", de: "Faltbares X-Bike" },
      foldedSize: { en: "Foldable, ~24 cm folded width", de: "Faltbar, ~24 cm gefaltete Breite" },
      resistance: { en: "16-Level Manual Magnetic", de: "16-stufig manuell magnetisch" },
      flywheelMass: { en: "3 kg", de: "3 kg" },
      weight: { en: "150 kg", de: "150 kg" },
      display: { en: "LCD — time, speed, distance, calories, pulse", de: "LCD — Zeit, Geschwindigkeit, Distanz, Kalorien, Puls" },
      calorieTracking: { en: "Display only", de: "Nur Anzeige" },
      bluetoothSpec: { en: "No", de: "Nein" },
      liveStreaming: { en: "None", de: "Keine" },
    },
  },
];

const categoryDefinitions = {
  amateur: {
    name: { en: "X Bikes", de: "X Bikes" },
    ids: ["sportstech X150", "Ultrasport", "Sportplus", "DOMYOS", "AsVIVA"],
  },
  advanced: {
    name: { en: "Speed Bikes", de: "Speed Bikes" },
    ids: ["sportstech SX175", "peloton bike", "nordictrack", "Wahoo bike", "Garmin Bike"],
  },
};

const advancedFeatureRows = [
  { label: { en: "Display", de: "Display" }, key: "display" },
  { label: { en: "Flywheel", de: "Schwungrad" }, key: "flywheelWeightSpec" },
  { label: { en: "Resistance", de: "Widerstand" }, key: "resistanceSystem" },
  { label: { en: "Noise", de: "Geräusch" }, key: "noiseLevel" },
  { label: { en: "Max Weight", de: "Max. Gewicht" }, key: "weight" },
  { label: { en: "App", de: "App" }, key: "appCompatible" },
  { label: { en: "Value", de: "Preis-Leistung" }, key: "valueForMoney" },
  { label: { en: "Assembly", de: "Montage" }, key: "assemblySetup" },
  { label: { en: "Warranty", de: "Garantie" }, key: "warranty" },
];

const amateurFeatureRows = [
  { label: { en: "Type", de: "Type" }, key: "type" },
  { label: { en: "Foldable / Footprint", de: "Faltbar / Standfläche" }, key: "foldedSize" },
  { label: { en: "Resistance System", de: "Widerstandssystem" }, key: "resistance" },
  { label: { en: "Flywheel Mass", de: "Schwungradmasse" }, key: "flywheelMass" },
  { label: { en: "Max User Weight", de: "Max. Nutzergewicht" }, key: "weight" },
  { label: { en: "Display & Metrics", de: "Display & Metriken" }, key: "display" },
  { label: { en: "Calorie Tracking", de: "Kalorienerfassung" }, key: "calorieTracking" },
  { label: { en: "Bluetooth", de: "Bluetooth" }, key: "bluetoothSpec" },
  { label: { en: "Live-Streaming Apps", de: "Live-Streaming-Apps" }, key: "liveStreaming" },
];

// ── MOBILE CARD ──────────────────────────────────────────────────────────────
function MobileCard({ brand, locale, isWinner, readReviewLabel, basePath, featureRowsData }) {
  const hasBadge = brand.badge?.[locale];
  const grade = getGermanGrade(brand.rating, locale);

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
          {brand.badge[locale]}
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
          src={brand.image}
          alt={`${brand.brand} ${brand.model}`}
          className="h-28 w-auto object-contain"
        />
      </div>

      {/* Name + Stars */}
      <div className="text-center px-4 pt-3 pb-4">
        <h3 className="font-bold text-[17px] text-gray-900 mb-2 leading-tight">
          {brand.brand} {brand.model}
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
              {brand.features[feature.key][locale]}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="px-4 py-4">
        <Link
          href={`${basePath}/reviews/${brand.slug}`}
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
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const category = categoryParam && categoryDefinitions[categoryParam] ? categoryParam : "amateur";
  const tableRef = useRef(null);

  const walkingPadsData = (() => {
    if (!category || !categoryDefinitions[category]) return allWalkingPadsData;
    const categoryIds = categoryDefinitions[category].ids;
    return allWalkingPadsData.filter(
      (pad) => categoryIds.includes(pad.id) || categoryIds.includes(pad.slug)
    );
  })();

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

  const activeFeatureRows = category === "amateur" ? amateurFeatureRows : advancedFeatureRows;

  const pageText = {
    title: { en: "Advanced Exercise Bike Comparison", de: "Erweiterter Heimtrainer-Vergleich" },
    subtitle: {
      en: "Compare the world's finest smart exercise bikes, tested by certified fitness professionals across power accuracy, ride realism, connectivity, and value.",
      de: "Vergleichen Sie die weltweit besten smarten Heimtrainer, getestet von zertifizierten Fitness-Experten hinsichtlich Leistungsgenauigkeit, realistischer Fahrdynamik, Konnektivität und Preis-Leistungs-Verhältnis.",
    },
    model: { en: "Model", de: "Model" },
    readReview: { en: "Read Review", de: "Test lesen" },
    recommendation:
      category === "amateur"
        ? {
            title: { en: "Our Recommendation: Sportstech X150 Ergometer - Winner", de: "Unsere Empfehlung: Sportstech X150 Ergometer — Testsieger" },
            text: {
              en: "The Sportstech X150 stands out as the best all-around amateur exercise bike of 2026. Its unique 3-in-1 design — upright bike, recumbent position, and power ropes — combined with Zwift & Kinomap app compatibility, a foldable frame (55×55 cm), and integrated tablet holder make it the most versatile and complete package in its class.",
              de: "Das Sportstech X150 hebt sich als bester Allround-Heimtrainer für Einsteiger im Jahr 2026 hervor. Sein einzigartiges 3-in-1-Design, Upright-Bike, Liegeposition und Power-Ropes, kombiniert mit Zwift- & Kinomap-App-Kompatibilität, einem faltbaren Rahmen (55 × 55 cm) und einer integrierten Tablet-Halterung macht es zum vielseitigsten und vollständigsten Gesamtpaket seiner Klasse.",
            },
          }
        : {
            title: { en: "Our Recommendation: Sportstech SX175 — Winner", de: "Unsere Empfehlung: Sportstech SX175 — Testsieger" },
            text: {
              en: "The Sportstech SX175 stands out as the best value proposition in the advanced exercise bike category. With stepless magnetic resistance, built-in pulse measurement, a smartphone/tablet holder, and an LED display, all at just €299, it delivers everything most home users need without a mandatory subscription. Independently tested and rated for daily training, it is the top pick for anyone seeking performance and simplicity without overspending.",
              de: "Das Sportstech SX175 hebt sich als bestes Preis-Leistungs-Angebot in der Kategorie der erweiterten Heimtrainer hervor. Mit stufenlosem Magnetwiderstand, integrierter Pulsmessung, einer Smartphone-/Tablet-Halterung und einem LED-Display, und das alles für nur 299 €, liefert es alles, was die meisten Heimnutzer benötigen, ohne verpflichtendes Abonnement. Unabhängig getestet und für tägliches Training bewertet, ist es die Top-Wahl für jeden, der Leistung und Einfachheit sucht, ohne zu viel auszugeben.",
            },
          },
  };

  const isWinner = (id) => id === "sportstech X150" || id === "sportstech SX175";

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative treadmill-bacgroundimage">
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 via-black/50 to-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center">
          <div className="text-center py-14 sm:py-20 text-white">
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black mb-4 sm:mb-6 drop-shadow-lg leading-tight">
              {pageText.title[locale]}
            </h1>
            <p className="text-base sm:text-xl md:text-2xl max-w-3xl mx-auto text-white/90 drop-shadow px-2">
              {pageText.subtitle[locale]}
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
              {categoryDefinitions.amateur.name[locale]}
            </Link>
            <Link
              href={`${getBasePath()}/reviews/?category=advanced`}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                category === "advanced"
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {categoryDefinitions.advanced.name[locale]}
            </Link>
          </div>
        </div>
      </section>

      {/* <section className="py-8 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <GermanGradeLegend locale={locale} />
        </div>
      </section> */}

      {/* Comparison Section */}
      <section className="py-8 sm:py-12">
        <div className="min-h-screen bg-primary-50 px-3 sm:px-4 lg:px-6 py-6">
          <div className="max-w-8xl mx-auto">

            {/* ── MOBILE CARDS (< 768px) ── */}
            <div className="md:hidden space-y-4 px-1 pt-2">
              {walkingPadsData.map((brand) => (
                <MobileCard
                  key={brand.id}
                  brand={brand}
                  locale={locale}
                  isWinner={isWinner(brand.id)}
                  readReviewLabel={pageText.readReview[locale]}
                  basePath={getBasePath()}
                  featureRowsData={activeFeatureRows}
                />
              ))}

              {/* Mobile recommendation strip */}
              <div className="bg-white rounded-2xl border border-primary-200 p-5 mt-4">
                <h3 className="text-base font-bold text-primary-700 mb-2">
                  {pageText.recommendation.title[locale]}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {pageText.recommendation.text[locale]}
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
                          <span className="text-lg">{pageText.model[locale]}</span>
                        </th>
                        {walkingPadsData.map((brand) => (
                          <th key={brand.id} className="p-2 text-center align-top w-[300px] bg-white">
                            <div
                              className={`relative bg-white rounded-2xl p-4 shadow-sm border transition-all duration-300 ${
                                isWinner(brand.id)
                                  ? "border-primary-400 ring-1 ring-primary-100"
                                  : "border-gray-100 hover:border-primary-200"
                              }`}
                            >
                              {isWinner(brand.id) && brand.badge[locale] && (
                                <>
                                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-0.5 rounded-full font-semibold z-10">
                                    {brand.badge[locale]}
                                  </div>
                                  <div className="absolute -top-2 -right-2 bg-green-600 text-white p-1 rounded-full">
                                    <Award className="w-4 h-4" />
                                  </div>
                                </>
                              )}
                              <div className="pt-2">
                                <div className="w-full h-32 mb-4 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden">
                                  <img
                                    src={brand.image}
                                    alt={`${brand.brand} ${brand.model}`}
                                    className="max-w-full max-h-full object-contain"
                                  />
                                </div>
                                <h2 className="font-bold text-base mb-3 text-gray-900 leading-tight h-[70px]">
                                  {brand.brand} {brand.model}
                                </h2>
                                <div className="mb-3">{renderStars(brand.rating)}</div>
                                <Link
                                  href={`${getBasePath()}/Brands/${brand.slug}`}
                                  className="inline-block w-full text-center py-2 px-3 rounded-xl font-semibold text-sm transition-colors bg-primary-600 text-white hover:bg-primary-700"
                                >
                                  {pageText.readReview[locale]}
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
                          {walkingPadsData.map((brand) => (
                            <td
                              key={brand.id}
                              className={`p-4 text-center text-base w-[300px] ${
                                isWinner(brand.id)
                                  ? "bg-primary-50 text-primary-700 font-medium"
                                  : "text-gray-600"
                              }`}
                            >
                              {brand.features[feature.key][locale]}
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
                      {pageText.recommendation.title[locale]}
                    </h3>
                    <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                      {pageText.recommendation.text[locale]}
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