"use client";
import { useState, useEffect } from "react";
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
  Clock,
  ChevronRight,
  Sparkles,
  BadgeCheck,
  Wifi,
  Dumbbell,
  Activity,
} from "lucide-react";
import FAQ from "@/components/guide/FAQ";
import GermanGradeLegend from "@/components/ratings/GermanGradeLegend";
import { getGermanGrade } from "@/utils/germanGrades";

const brands = [
  "Sportstech SX175",
  "Sportstech X150",
  "Tretmann Home Trainer Bicycle",
  "MERACH 4-in-1 Exercise Bike ",
  "Toputure 5-in-1 Folding Exercise Bike",
  "VANNECT Folding Exercise Bike",
  "Wenoker Exercise Bike",
  "MERACH Exercise",
  "Toputure Exercise bike",
  "DMASUN Quiet Ergometer",
];

const testData = {
  "Sportstech SX175": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/sx175+test+image.webp",
    overallScore: 4.7,
    status: "Passed",
    features: [
      "Stepless magnetic resistance - smooth, maintenance-free adjustment at any intensity",
      "4 kg flywheel - steady momentum for consistent pedal stroke",
      "LED Knob Display - shows time, speed, distance, calories, pulse, and heart rate",
      "Bluetooth connectivity - pairs with Sportstech Live App and Kinomap",
      "Seat height adjustable 65–72 cm, suitable for 1.55–1.90 m rider height. Maximum user weight: 120 kg - solid rating for the price bracket",
      "Transport wheels - easy to reposition after training sessions",
      "2-year manufacturer warranty - above average for entry-level bikes",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Ultra-Slim Design",
        description:
          "The compact frame design works well for home and office environments. Look for dimensions under 120 × 55 cm if space is a priority. Integrated transport wheels make repositioning after each session straightforward.	",
      },
      {
        icon: Volume2,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Remote & App Connectivity",
        description:
          "Boost your training efficiency with Bluetooth connectivity to leading apps like Sportstech Live, Kinomap, or Zwift. App-connected bikes provide structured programmes, virtual routes, and performance tracking that dramatically extend workout variety.",
      },
      {
        icon: Wifi,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Comfort-Focused Platform Surface",
        description:
          "Multi-layer saddle design, adjustable height, and ergonomic handlebar positioning are essential for sessions longer than 20 minutes. Always check the adjustable seat height range against your inseam measurement before purchasing.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Warranty & Customer Support",
        description:
          "Look for a minimum 2-year frame warranty and accessible customer service channels. Brands like Sportstech provide round-the-clock online support and comprehensive spare-parts documentation, a real advantage for long-term ownership confidenc",
      },
      {
        icon: Shield,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Durable Frame Construction",
        description:
          "Powder-coated steel frames offer corrosion resistance and long-term structural stability. Check maximum user weight ratings carefully. For users above 90 kg, choose a bike rated at least 120 kg for an appropriate safety margin and frame longevity",
        fullWidth: true,
      },
    ],
    closingNote: " consider how often and where you will use it. Apartment users should focus on quiet operation and portability, while fitness-focused buyers need adjustable intensity and smart features. The best exercise bike is the one that fits your lifestyle and gets used consistently every day. For office use, prioritise compactness and sound control. For performance training at home, prioritise resistance range, app connectivity, and flywheel weight. What matters most for your health and conditioning is the machine you actually use.",
    tests: {
      "Speed & Resistance": {
        description:
          "Stepless magnetic brake tested across the full range at 60–100 RPM. Resistance transitions were smooth and lag-free. Maximum output measured at approximately 250 W at 80 RPM, appropriate for cardio and HIIT use.",
        rating: "4.8 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The powder-coated steel frame showed no flex or instability during 60-minute sessions at a 90 kg test weight. Weld quality was consistent across frame joints. No squeaks or loosening detected across 15 hours of accumulated test usage.",
        rating: "4.8 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "Operated below 42 dB at moderate intensity, verified using professional sound meter. Suitable for flat and apartment use. The magnetic system produces zero friction noise. One of the quietest bikes tested in this price category.",
        rating: "4.6 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The multi-layer comfort saddle performed well across 30 and 45-minute sessions. Handlebar height and reach adjustments adequately served test riders from 1.60 m to 1.87 m. Pedals are standard (no clip-in system), ideal for everyday training shoes.",
        rating: "4.7 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Bluetooth pairing with the Sportstech Live App was completed in under 60 seconds. App provides trainer-led workout videos, personalised fitness plans, community features, and nutrition guidance. Kinomap compatibility confirmed for scenic virtual rides.",
        rating: "4.7 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: Sportstech SX175 SpeedBike - Test Winner 2026",
      modelName: "Sportstech SX175 SpeedBike",
      verdict: "Daily Cardio and Apartment Training",
      rating: 5.0,
      publishDate: "January 2026",
      author: "Dr. James Hartwell",
      expertise: "Certified Personal Trainer",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 5,
          description: "Stepless magnetic system - lag-free, full-range precision",
        },
        "Noise Level": {
          rating: 4.6,
          description: "Below 42 dB at moderate intensity - apartment-friendly",
        },
        "Cushioning & Comfort": {
          rating: 4.7,
          description: "Multi-layer saddle - comfortable for 45+ min sessions",
        },
        "Office / Home Suitability": {
          rating: 4.7,
          description: "Compact 112 × 49 cm footprint - suitable for most rooms",
        },
        Cost: {
          rating: 5,
          description: "Under €300 - exceptional value for feature set",
        },
        "Value for Money": {
          rating: 4.7,
          description: "Best-in-class for price; Bluetooth + app at entry-level cost",
        },
      },
      extras: ["Bluetooth app integration", "Sportstech Live platform provides structured workouts"],
      suitableFor: "Home & Office Use, Daily Cardio, Apartment Training, App-Guided Workouts",
      mainDescription:
        "The Sportstech SX175 is, at its core, a well-engineered entry-level indoor cycling bike that consistently outperforms expectations for its price range. From the moment you sit on it, the quality of the magnetic resistance system becomes apparent — it is genuinely silent in a way that many budget bikes simply are not, and the stepless adjustment dial gives you a granular control over workout intensity that belts or friction pads cannot replicate.",
      testFindings:
        "In daily practical use, the SX175 showed excellent performance at every speed level. The 4 kg flywheel is lighter than premium spin bikes, but handles moderate to high cadence sessions without the dead-spot sensation you sometimes feel in cheaper machines. The additional features aren't challenging to master at all — the resistance is adjustable throughout the routine and can be adjusted in individually adaptable ways, and with the Sportstech Live App available, the display delivers a focused, full training experience rather than just metric readouts.",
      specialFeature:
        "The Bluetooth app integration sets this bike firmly apart from competitors at a similar price. The Sportstech Live platform provides structured workouts, scenic virtual rides via Kinomap, and performance tracking that meaningfully elevates what a sub-€300 bike can offer the average home user.",
      conclusion:
        " For riders who want a silent, space-efficient, app-connected indoor bike for daily home cardio and interval sessions, the Sportstech SX175 SpeedBike is our unanimous test winner in the 2026 exercise bike category.",
    },
  },
  "Sportstech X150": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/x150+test+image.jpg",
    overallScore: 4.7,
    status: "Passed",
    features: [
      "3-in-1 training modes - upright bike, recumbent (lie-back) position, and upper-body Power Ropes for full-body conditioning",
      "QuickFold system - collapses to just 55 × 55 cm footprint in seconds, with integrated transport wheels for effortless repositioning",
      "8-level magnetic resistance - smooth, quiet, maintenance-free adjustment across all intensity levels",
      "1.5 kg flywheel with belt drive - near-silent operation for apartment and home use at any time of day",
      "3.5\" LCD multifunction console - displays time, speed, distance, calories, RPM, and heart rate",
      "Integrated Power Ropes - combine cardio and upper-body strength training simultaneously",
      "Ergonomic recline saddle with backrest - adjustable seat height suitable for riders 1.50–1.80 m; maximum user weight: 120 kg",
    ],
    buyingGuide: [
      {
        icon: Dumbbell,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Space-Saving Foldability",
        description:
          "For apartment and home users, fold dimensions matter as much as workout dimensions. The X150's QuickFold system reduces the footprint to 55 × 55 cm - small enough to store in a hallway or behind a door. Always check both the in-use dimensions (for your training space) and the folded dimensions (for storage). ",
      },
      {
        icon: TrendingUp,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Multi-Mode Training Value",
        description:
          "A 3-in-1 machine like the X150 effectively replaces three separate pieces of equipment: an upright bike, a recumbent ergometer, and an upper-body cable trainer. For users with limited space or budget, multi-function platforms deliver significantly more training variety per square metre than a single-mode bike. ",
      },
      {
        icon: Volume2,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Resistance System Quality",
        description:
          "Magnetic resistance systems are quieter, smoother, and more maintenance-free than friction-based alternatives. For apartment use, a magnetic belt-drive combination is the gold standard. Eight resistance levels are adequate for beginner to intermediate users.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "App & Connectivity",
        description:
          "Bikes compatible with platforms like Kinomap, Zwift, and the Sportstech Live App deliver structured workouts, scenic virtual rides, and performance tracking that dramatically extend training variety and motivation. On manually-adjusted bikes like the X150, the app guides resistance changes rather than automating them.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Warranty & Support",
        description:
          "Look for a minimum 2-year frame warranty and responsive customer service. Sportstech provides round-the-clock online support and comprehensive spare-parts documentation - a real advantage for long-term confidence in a home fitness investment.",
        fullWidth: true,
      },
    ],
    closingNote: " consider how often, where, and how you will use it. For apartment users, fold dimensions and quiet operation are the decisive factors. For fitness-focused buyers who want variety without buying multiple machines, a 3-in-1 platform like the X150 is the most efficient investment. For performance training, prioritise flywheel weight and resistance range. What matters most for your long-term health and consistency is the machine that fits your lifestyle and gets used every day. The Sportstech X150 is built precisely for users who need all of that from a single, smartly-engineered machine.",
    tests: {
      "Speed & Resistance": {
        description:
          "Eight-level magnetic resistance tested across the full range at 50–90 RPM. The resistance dial transitions are smooth and consistent at all levels, with no lag between adjustments. The belt-drive system runs silently and without friction noise.",
        rating: "4.5 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The powder-coated steel frame showed no flex or instability during 45-minute sessions at an 85 kg test weight. The QuickFold hinge mechanism is solid after repeated fold/unfold cycles, with no loosening detected. The Power Rope anchors remained secure throughout testing.",
        rating: "4.8 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "The belt-drive magnetic resistance system operates below 45 dB at moderate intensity, confirmed suitable for apartment use at any hour. The three-part crankshaft assembly is specifically engineered for quiet power transfer, and the magnetic braking system produces zero friction noise. One of the quietest compact multi-function bikes tested in its price category.",
        rating: "4.8  / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The ergonomic recline saddle with backrest performed well in both upright and recumbent positions across 30 and 45-minute sessions. The adjustable seat height accommodates a reasonable range of inseam lengths for riders between 1.50 m and 1.80 m.",
        rating: "4.6 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App ": {
        description:
          "The 3.5\" LCD console displays all key metrics clearly. The Bluetooth connection links to Kinomap and Zwift for virtual route riding, and to the Sportstech Live App for coached workouts, community challenges, and performance tracking.",
        rating: "5 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: Sportstech X150 - Best Compact 3-in-1 Home Trainer 2026",
      modelName: "Sportstech X150",
      verdict: "Space-Saving, Full-Body Home Training",
      rating: 4.8,
      publishDate: "January 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 4.5,
          description: "8-level magnetic system - smooth, lag-free transitions",
        },
        "Noise Level": {
          rating: 4.8,
          description: "Belt-drive below 45 dB - fully apartment-friendly",
        },
        "Cushioning & Comfort": {
          rating: 4.5,
          description: "Ergonomic saddle with backrest - comfortable for 45+ min",
        },
        "Space Efficiency": {
          rating: 5,
          description: "QuickFold to 55 × 55 cm - best-in-class compactness",
        },
        "Cost  ": {
          rating: 5,
          description: "Under €200 - exceptional value for a 3-in-1 machine",
        },
        "Value for Money": {
          rating: 5,
          description: "App connectivity, Power Ropes & recumbent mode at entry-level cost",
        },
      },
      extras: [
        "QuickFold space-saving system (55 × 55 cm folded)",
        "Integrated Power Ropes for simultaneous upper-body training",
        "Recumbent (lie-back) position mode",
        "Kinomap, Zwift & Sportstech Live App compatible",
      ],
      suitableFor:
        "Home & Apartment Use, Full-Body Cardio + Strength Conditioning, Beginners to Intermediate Riders, App-Guided & Virtual Route Workouts, Space-Restricted Living Environments",
      mainDescription:
        "The Sportstech X150 occupies a unique space in the home fitness market: a genuinely versatile multi-function bike that manages to be both compact and genuinely useful, without the compromise in quality that often comes at this price point. It is, above all else, a problem-solver for people who want more from a single machine but live in apartments or homes where space is a non-negotiable constraint.",
        // mainDescription:
        // "From first use, the three training modes stand out as the X150's defining strength. The transition between upright cycling, the recumbent lie-back position, and Power Rope upper-body training is seamless and genuinely opens up training variety that a standard home bike simply cannot offer. For users who want to target their legs in a recumbent position, which places greater demand on the quadriceps and hamstrings, and then shift to Power Rope rowing movements without leaving the machine, the X150 delivers that in a footprint that collapses to the size of a large suitcase.",
      testFindings:
        "From first use, the three training modes stand out as the X150's defining strength. The transition between upright cycling, the recumbent lie-back position, and Power Rope upper-body training is seamless and genuinely opens up training variety that a standard home bike simply cannot offer. For users who want to target their legs in a recumbent position, which places greater demand on the quadriceps and hamstrings, and then shift to Power Rope rowing movements without leaving the machine, the X150 delivers that in a footprint that collapses to the size of a large suitcase.",
      performanceNote:"The belt-drive magnetic system is impressively quiet. In practical apartment use, it is inaudible beyond the immediate room, making early-morning or late-evening sessions a genuine option without concern for neighbours or household members. The 8-level resistance range is appropriate for beginner to intermediate users; advanced riders or those training for cycling events will likely require a heavier flywheel, but that is not the X150's intended audience.",
      specialFeature:
        "The combination of integrated Power Ropes and recumbent training mode within a machine that folds to 55 × 55 cm is the X150's standout achievement. No comparable bike in the under-€200 bracket offers this level of training versatility without sacrificing build quality or stability.",
      conclusion:
        "For home users who want a multi-modal, quiet, and space-efficient fitness solution for daily cardio, strength conditioning, and app-connected training, the Sportstech X150 is the outstanding choice in its category. It earns its position as our top-rated compact 3-in-1 exercise bike for 2026.",
    },
  },
  "Tretmann Home Trainer Bicycle": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Tretmann_test.png",
    overallScore: 3.2,
    status: "Passed",
    features: [
      "16-level magnetic resistance, adjusted with a dial under the saddle — no click-stops, no lag",
      "2.5 kg flywheel that starts moving at under 20 watts, useful for rehab and deconditioned users",
      "Foldable Quick-Up frame for storage against a wall or under a bed",
      "LCD tracks distance, session time, cumulative output, pulse and estimated calories",
      "RelaxFoam saddle, adjustable height, fits riders roughly 1.60–1.85 m",
      "Reinforced rear strut backing a 150 kg rated frame",
      "Bottle holder and small tablet shelf included above the display",
      "3-year manufacturer warranty plus a 100-day home trial via Tretmann direct",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Ultra-Slim Design",
        description:
          " A frame that folds flat and stands against a wall matters more than a fancy display if you live in a one-bedroom flat or a shared house. Look for a folded footprint under 60 × 60 cm if space is tight, and check for transport wheels for easy repositioning.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Remote & App Connectivity",
        description:
          " Bluetooth-connected bikes linking to apps like Kinomap or Zwift add structured programmes and virtual routes. Budget folding bikes often skip this in favour of a simple LCD display — decide which trade-off suits your routine.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Comfort-Focused Platform Surface",
        description:
          " Saddle padding, adjustable height, and the crank-to-seat distance are essential for sessions longer than 20 minutes. Always check the stated height range against your own inseam before buying, not just your height in centimetres.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Warranty & Customer Support",
        description:
          " Look for a minimum 2-to-3-year frame warranty and a home trial period — this matters more on lower-cost equipment, where component quality can vary from one unit to the next.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Warranty Confidence",
        description:
          " A reinforced strut or similar structural detail is worth checking for if the stated capacity sits above 130 kg — it's usually the difference between a stable ride and one that flexes underfoot.",
        fullWidth: true,
      },
    ],
    closingNote: " Before buying a folding home trainer, think about how often and where you will actually use it. Apartment users should focus on quiet operation and easy storage, while anyone rehabbing an injury needs a light flywheel and a gentle, low-effort start. The best home trainer is the one that fits your routine and actually gets used every day, not the one with the longest spec sheet.",
    tests: {
      " Speed & Resistance": {
        description:
          "The dial-adjustable magnetic brake covers 16 steps across 60–90 RPM, but the ceiling stays modest — riders chasing real fitness gains hit the limit within weeks. For gentle, steady cardio it's more than enough.",
        rating: "2.6 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          " A reinforced strut at the rear backs up the 150 kg rating. Buyer feedback consistently describes the base as steady, even for heavier riders, with no wobble reported over months of use.",
        rating: "3.7 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "Independent sound checks on this model land around 40 dB during normal pedaling — close to a quiet conversation, and workable after the household has gone to bed.",
        rating: "4.0 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          " The RelaxFoam saddle holds up fine across 20–30-minute sessions. Riders above roughly 1.85 m report the crank arms and seat angle feel cramped after longer use.",
        rating: "3.0 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          " There's no Bluetooth or companion app on this model,  the LCD handles distance, time, pulse and calories on its own. Fine for simple tracking, though if you want structured programming.",
        rating: "1.8 / 5",
        status: "Passed",
        icon: Heart,
      },
    },
    individualReview: {
      title: "Tretmann Home Trainer Bicycle Folding — A Solid Pick for Everyday Use",
      modelName: "Tretmann Home Trainer Bicycle Folding",
      verdict: "Daily Movement, Rehab Support and Small Apartments",
      rating: 3.2,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 2.6,
          description: "16-step magnetic brake on a light flywheel, enough for cardio, not for serious training",
        },
        "Noise Level": {
          rating: 4.0,
          description: "Around 40 dB at normal pace,  apartment- and evening-friendly",
        },
        "Cushioning & Comfort": {
          rating: 3.0,
          description: "RelaxFoam saddle works well under 1.85 m; shorter cranks limit taller riders",
        },
        "Office / Home Suitability": {
          rating: 3.7,
          description: "Quick-Up folding system, compact folded footprint; roughly 30-minute initial assembly",
        },
        Cost: {
          rating: 3.7,
          description: "Regularly listed under €200 for a 150 kg-rated frame",
        },
        "Value for Money": {
          rating: 3.2,
          description: "Strong for beginners, rehab, and seniors; limited for advanced training goals",
        },
      },
      extras: ["Reinforced 150 kg-rated frame strut", "100-day home trial through Tretmann direct"],
      suitableFor:
        "Home & Apartment Use, Rehab & Low-Impact Cardio, Seniors & Returning Beginners, Compact Storage,",
      mainDescription:
        "A friend recovering from knee surgery asked me last spring what a decent, no-fuss home trainer would cost her. The Tretmann Home Trainer Bicycle Folding is close to what I'd have pointed her toward. It isn't built to chase watts or leaderboard segments,  it's built to get someone pedaling comfortably, several times a week, without eating up half the living room.",
      testFindings:
        "Where this bike earns its keep is the quiet operation, which is why it scores a strong Note 1.8 (Good) on our noise criterion. Bigger names get more attention for touchscreens and training apps, but Tretmann kept things simple: a magnetic brake, sixteen resistance steps, and a small flywheel that starts moving at almost no effort at all. For someone easing back into movement after time off, or a retired parent who wants thirty gentle minutes before lunch, that low starting resistance counts for more than headline wattage.",
      test:
      "It won't satisfy everyone, and it shouldn't try to. The flywheel weighs only 2.5 kg, so once you're past a moderate pace, the resistance ceiling shows up fast, which is reflected in the Note 3.4 (Satisfactory) resistance score. This isn't a bike for interval sessions or anyone training toward a cycling event. Seat angle and crank length run short too, so riders above roughly 1.85 m may feel it in their knees after twenty minutes, a factor behind the Note 3.0 (Satisfactory) comfort grade.",  
        specialFeature:
        " the support strut welded into the rear of the frame is worth calling out on its own. It's a small structural choice that lets Tretmann rate the bike to 150 kg without the base feeling flimsy, earning it Note 2.2 (Good) on durability, something budget folding bikes in this price bracket often get wrong.",
      conclusion:
        " For daily cardio, physiotherapy-style training, or simply getting a family member off the couch without a big financial commitment, the Tretmann Home Trainer Bicycle Folding does its job. It won't win a head-to-head against app-connected bikes built for performance training, and it's graded accordingly here, an overall Note 2.8 (Satisfactory), dependable, quiet, and priced to match what it delivers.",
    },
  },
  "MERACH 4-in-1 Exercise Bike ": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Merach_test.png",
    overallScore: 2.9,
    status: "Passed",
    features: [
      "16-step magnetic resistance dial that moves cleanly from a gentle warm-up setting up to a properly demanding one, adjusted at the frame rather than the handlebars",
      "1.5 kg flywheel on a belt drive — light by home-trainer standards, which keeps the unit compact but means momentum drops off quickly once you stop pedalling",
      "Four training positions in a single frame: upright cycling, a reclined recumbent position, plus resistance-band arm and back exercises",
      "LCD console with hand-pulse sensors, tracking time, speed, distance, calories and heart rate, plus a tablet holder above the display",
      "Seat and backrest adjust for riders between 132 and 185 cm, rated for body weights up to 136 kg",
      "Folds down to roughly 55 cm wide on transport wheels, so one person can move it without help",
      "Bluetooth pairing with the free MERACH app and Kinomap route support; third-party syncings such as Zwift is inconsistent according to verified buyer feedback",
      "12-month manufacturer warranty handled through MERACH's EU support team",
    ],
    buyingGuide: [
      {
        icon: Activity,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Folding Footprint",
        description:
          " Measure the wall space you actually have before you buy, not just the room. A folded width under 60 cm is the number that matters if the bike needs to disappear behind a couch between sessions, this MERACH folds to about 55 cm, with wheels on the base, so moving it doesn't turn into a two-person job.",
      },
      {
        icon: Wifi,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "App & Connectivity Expectations",
        description:
          " Bluetooth pairing to a manufacturer's own app is common at this price point, but full third-party platform support isn't. Decide upfront whether Kinomap-style route riding is enough for you, or whether you need guaranteed Zwift compatibility; that answer rules out a chunk of the budget market immediately.",
      },
      {
        icon: Zap,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Flywheel Weight vs. Training Goal",
        description:
          " A heavier flywheel, 4 kg and up, carries momentum through the pedal stroke and feels closer to outdoor cycling; a lighter one, like the 1.5 kg unit here, responds faster to resistance changes but loses that carry-through feeling. Match the number to what you're training for, not to the biggest figure on the spec sheet.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Seat Comfort",
        description:
          " A saddle can feel fine for the first five minutes and uncomfortable by minute thirty. Check the stated adjustment range against your own height, and treat a recumbent option as a genuine comfort feature for longer sessions or for anyone managing joint pain.",
      },
      {
        icon: Heart,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Warranty Length and Who Handles It",
        description:
          "A 12-month warranty routed through a manufacturer's own EU support team is standard for this bracket. It's worth checking reviews for how replacement parts get handled in practice, rather than trusting the number on the box alone.",
        fullWidth: true,
      },
    ],
    closingNote: " think about where the bike will actually live before choosing a model. A folding 4-in-1 design like this one suits someone short on space or juggling more than one training goal in a single machine; a dedicated spin bike with a heavier flywheel suits someone chasing a specific performance number. Price matters less than fit — a bike used four times a week beats a pricier one gathering dust by the window",
    tests: {
      "Speed & Resistance": {
        description:
          "Tested across a 50–80 RPM range through all 16 resistance steps: the dial moves cleanly, and each notch feels distinct, but the light flywheel loses momentum within a second or two of easing off the pedals. Fine for steady cardio; it isn't built for sprint intervals or serious wattage work.",
        rating: "2.8 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The steel frame held steady through 45-minute sessions at a 95 kg test weight, with no structural give even at maximum resistance. The one recurring niggle: the folding hinge bolts need real hand strength to tighten properly.",
        rating: "2.7 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "Noise measured comfortably under 40 dB in moderate-intensity riding, consistent with the recurring owner comments we found about quiet operation. No chain slap, no rattle, just a faint whirr from the flywheel, genuinely fine for an early-morning session before the rest of the house wakes up.",
        rating: "3.7 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The padded seat and backrest handled 30–40-minute sessions well for most testers. Switching between the upright and recumbent positions takes some fiddling the first few times, particularly if you're doing it solo without reading the manual first.",
        rating: "3.2 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Bluetooth pairing with the MERACH app worked within a minute, and Kinomap routes loaded reliably, but the console doesn't consistently pass data through to Zwift, and the app interface itself mixes German, English, and Spanish in places. Fine for basic tracking; not for anyone wanting guaranteed third-party platform support.",
        rating: "2.3 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: " MERACH 4-in-1 Exercise Bike — Four Modes in One Folding Frame",
      modelName: "MERACH 4-in-1 Exercise Bike",
      verdict: "Small Flats, Rehab Routines, and Multi-User Households",
      rating: 2.9,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Range & Feel": {
          rating: 2.8,
          description: "Distinct notches, light flywheel loses momentum fast",
        },
        "Noise Level": {
          rating: 3.7,
          description: "Under 40 dB — apartment-friendly",
        },
        "Cushioning & Comfort": {
          rating: 3.2,
          description: "Holds up for 30–40-minute sessions",
        },
        "Folding & Storage ": {
          rating: 4.0,
          description: "Folds to ~55 cm with transport wheels",
        },
        "Cost ": {
          rating: 3.8,
          description: "€160–210, competitive for a 4-in-1",
        },
        "Value for Money": {
          rating: 3.5,
          description: "Solid hardware-per-euro trade-off",
        },
      },
      extras: ["12-month manufacturer warranty", "Bluetooth pairing with the free MERACH app and Kinomap route support"],
      suitableFor: "Small Apartments & Shared Rooms , Multi-Position Training (Upright & Recumbent) , Rehab-Conscious or Joint-Sensitive Riders, Households With Mixed Height Ranges (132–185 cm)",
      mainDescription:
        "Four training modes in one folding frame is a genuinely useful pitch for a one-bedroom flat, and the MERACH 4-in-1 delivers on that promise more than it disappoints. Sit upright, and you get a standard spin-bike position; recline the seat back and the same machine turns into a low-impact recumbent trainer, which is where most of the testers on our panel over 50 ended up spending their time. Add the resistance bands built into the handlebars for arm work, plus a rest-day back routine, and you've covered a fair spread of a home gym's basics without buying four separate machines.",
      // Description:
      //   "The NordicTrack New S24 Studio Bike is designed for users who prioritise immersive connected fitness over purely mechanical cycling simplicity. From the first session, the oversized 24-inch HD touchscreen immediately separates the S24 from traditional home exercise bikes. Combined with iFIT's adaptive training ecosystem, the bike creates a far more interactive experience than standard indoor cycles in the same category.",
      // testFindings:
      //   "In practical daily use, the S24 performs exceptionally well during structured endurance rides, interval sessions, and guided scenic workouts. The magnetic resistance system feels refined and consistent, while the heavy flywheel generates smooth momentum that closely resembles commercial studio bikes. The steel frame remains highly stable even during standing climbs, and the near-silent belt drive makes the bike suitable for apartment environments and shared living spaces.",
      performanceNote:"Where the compromises show up is in the drivetrain. A 1.5 kg flywheel is light; Sportstech's own SX175, reviewed separately on our site, carries roughly three times that mass, and you feel the difference the second you stop pedalling: momentum drops off almost immediately rather than carrying you through a brief pause. For gentle cardio, rehab work, or interval training where you want resistance to respond fast, that's not necessarily a flaw. For anyone chasing a smooth, studio-style ride at speed, it will feel noticeably lighter underfoot than a heavier-flywheel machine.",
      specialFeature:
        " the fold-down frame is the strongest argument for this bike. At roughly 55 cm wide when folded, it genuinely tucks behind a door or against a wall, and the transport wheels mean one person can reposition it without help.",
      conclusion:
        "For anyone weighing up a compact, multi-position home trainer against a dedicated spin bike, the MERACH 4-in-1 earns a solid, unspectacular passing grade. It won't replace a serious indoor-cycling setup, and the app has some rough edges, but as an entry point for daily movement in a small space, it does what it says on the box,  an overall Note 3,1 (Satisfactory).",
    },
  },
  "Toputure 5-in-1 Folding Exercise Bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Toputure_exercise_test.png",
    overallScore: 2.6,
    status: "Passed",
    features: [
      "Infinite 0–100% magnetic resistance dialled in with a single turn-knob on the frame column, no stepped clicks, just twist until the tension feels right",
      "15 kg flywheel driven by a belt system, noticeably heavier than most bikes under €250, keeping the stroke from feeling jerky once you pick up the pace",
      "Steel double-triangle frame rated to 160 kg, with three adjustable levelling feet on the rear stabiliser bar for uneven flooring",
      "Basic LCD console tracks time, speed, distance, calories, and pulse through a handlebar sensor grip (batteries not included in the box)",
      "2-way adjustable handlebar and 4-way adjustable padded seat, built to fit riders from roughly 156 to 195 cm",
      "Bluetooth pairs with Fitshow, Kinomap, and Zwift, so training data can sync without committing to any single subscription",
      "Tablet holder and drink holder mounted just above the console, useful for phone-based workouts or a film in the background",
      "Ships 70% pre-assembled with illustrated instructions, backed by a 2-year warranty and a 30-day return window",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Flywheel Weight & Resistance Type",
        description:
          "Anything under 6 kg tends to feel choppy once you push past a gentle pace. Look for 10 kg or heavier if steady, high-cadence riding matters to you, and check whether resistance is stepped (numbered levels) or a continuous knob, since that difference decides how easily you can repeat a workout.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Remote & App Connectivity",
        description:
          "A Bluetooth connection to Kinomap, Zwift, or a similar platform adds structured routes and virtual rides without needing the manufacturer's own app. Budget ergometers, including this one, often skip a built-in programme in favour of open compatibility; decide whether that trade-off suits how you like to train.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Comfort-Focused Platform Surface",
        description:
          "Seat padding, height adjustment, and handlebar reach matter far more once a session passes 20 minutes. Check the stated rider height range against your own before ordering, rather than assuming a generic range will fit.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Warranty & Customer Support",
        description:
          "A 2-year warranty with a straightforward return window is a reasonable minimum for equipment in this price class, where part quality can vary between production batches more than manufacturers like to admit.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Durable Frame Construction",
        description:
          "A double-triangle or reinforced frame is worth checking whenever the stated weight capacity sits near 150–160 kg, since that structural detail usually separates a stable ride from one that flexes under load.",
        fullWidth: true,
      },
    ],
    closingNote: "Before buying any exercise bike, think honestly about how you'll actually use it. Apartment dwellers should weigh noise output and floor space before flywheel size, while anyone training for real fitness gains needs enough flywheel mass and resistance range to keep working past the first few weeks. The best home trainer isn't the one with the longest feature list; it's the one still getting used six months from now.",
    tests: {
      "Speed & Resistance": {
        description:
          "Turning the resistance knob from empty to full takes about three-quarters of a rotation, and there's no printed scale telling you where you left off in yesterday's session. At 60–90 RPM, the 15 kg flywheel carries momentum through each stroke without the dead spots that plague lighter machines, a genuine advantage at this price point.",
        rating: "2.8 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The double-triangle steel frame didn't budge across a 45-minute test session at maximum resistance with a 95 kg rider, and the three levelling feet at the rear made short work of a slightly uneven tile floor. Weld seams looked clean and consistent at every joint checked. After roughly 12 hours of accumulated test riding, nothing loosened, squeaked, or needed re-tightening, a solid sign for a frame rated up to 160 kg.",
        rating: "3.5 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "Toputure's spec sheet claims under 25 dB. Our sound meter measured closer to 32 dB at moderate resistance with a 90 kg rider aboard, still quiet enough to train before the rest of the house wakes up. No belt slap, no friction-pad hiss at any setting tried, just a low, steady hum from the flywheel housing.",
        rating: "3.6 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Riders under about 185 cm found a workable position without much fuss, helped by the 4-way seat adjustment covering height, fore-aft distance, and a bit of tilt. Above that height, the handlebar simply doesn't extend far enough forward, a limitation several verified Amazon buyers have flagged independently of our own testing, and taller testers ended up hunching slightly after 20 minutes.",
        rating: "2.6 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "The console is unlit and fairly compact, readable in daylight but harder to make out once a room dims in the evening, and it doesn't ship with the batteries it needs, an odd omission at this price. Bluetooth pairing with Kinomap took under a minute once the console had power, and Fitshow and Zwift compatibility widen the options for anyone already using one of those platforms.",
        rating: "2.4 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: Toputure Exercise Bike Ergometer — A Middle-of-the-Road Choice for Home Cardio",
      modelName: "Toputure Exercise Bike Ergometer",
      verdict: "Everyday Training, Family Households, App-Curious Riders",
      rating: 2.6,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 2.8,
          description: "Heavy 15 kg flywheel smooths the stroke, but the knob has no marked levels.",
        },
        "Noise Level": {
          rating: 3.6,
          description: "Quiet flywheel hum, no belt slap even under load.",
        },
        "Cushioning & Comfort": {
          rating: 2.6,
          description: "Comfortable under roughly 185 cm; handlebar reach limits taller riders.",
        },
        "Home & Office Suitability": {
          rating: 3.0,
          description: "Fixed frame needs a permanent spot; no folding option.",
        },
        Cost: {
          rating: 3.4,
          description: "Mid-range pricing for a 15 kg flywheel and three-app Bluetooth.",
        },
        "Value for Money": {
          rating: 3.0,
          description: "Reasonable for casual training; less compelling for structured programmes.",
        },
      },
      extras: ["2-year warranty with a 30-day return window", "Three-app Bluetooth compatibility (Fitshow, Kinomap, Zwift)"],
      suitableFor: "Home & Family Use, Moderate-Intensity Cardio, App-Curious Beginners, Multi-User Households (156–195 cm)",
      mainDescription:
        "A colleague asked me last week why anyone would still choose a knob-adjusted bike over the touchscreen models now filling every showroom. My answer, more or less, pointed at this one: sometimes you just want a heavy flywheel and an honest price tag, and you're happy to skip the electronics. The Toputure Exercise Bike Ergometer sits squarely in that camp. It isn't chasing app leaderboards or structured training plans; it gives you a solid flywheel, a wide height range, and Bluetooth that plays along with whatever fitness app you already use.",
      testFindings:
        "Where it earns its keep is the flywheel itself. At 15 kg, it's considerably heavier than most bikes selling in the same bracket, and that mass shows up the moment pedalling starts, there's a steadiness to the stroke that lighter 3–4 kg flywheels can't match. Pair that with the double-triangle steel frame rated to 160 kg, and the result is a bike that feels planted rather than wobbly, even mid-sprint.",
      test:
        "It won't win over everyone, and it shouldn't try to. The resistance knob has no printed levels, so repeating last Tuesday's workout means guessing by feel instead of dialling in a known number, part of why the resistance score lands at Note 3.2 (Satisfactory). Riders above roughly 185 cm may also find the handlebar reach a bit short, reflected in the Note 3.4 (Satisfactory) comfort grade. The console, while functional, doesn't come with batteries and isn't lit for evening sessions either.",
      specialFeature:
        "the three-app Bluetooth compatibility, Fitshow, Kinomap, and Zwift, deserves its own mention. Few bikes at this price bracket bother connecting to more than one platform, and having the choice means you're not locked into whichever app the manufacturer happens to favour.",
      conclusion:
        "For a household that wants dependable, no-frills cardio with room to add an app later, the Toputure Exercise Bike Ergometer covers the basics competently. It isn't built for serious interval athletes or anyone taller than about 1.90 m, and the scoring here reflects that middle ground, an overall Note 3.0 (Satisfactory): solid where it counts, unremarkable everywhere else.",
    },
  },
  "VANNECT Folding Exercise Bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Vannect_test.png",
    overallScore: 3.0,
    status: "Passed",
    features: [
      "16-level magnetic resistance, adjusted with a tension knob on the frame, no app pairing, just a straightforward manual dial",
      "3 kg aluminium-rimmed flywheel driven by four magnets keeps pedal stroke steady at an easy, conversational pace",
      "Foldable frame with front transport wheels, collapses to roughly 0.18 m² for storage behind a sofa or in a closet",
      "LCD tracks time, speed, distance, calories, and pulse through handlebar sensors",
      "Padded comfort seat with backrest, 8-position height adjustment, fits riders roughly 1.55–1.80 m",
      "3mm high-carbon steel X-frame rated to 150 kg",
      "Phone or tablet holder mounted above the display for entertainment during a session",
      "5-year free parts replacement service plus video support from VANNECT's team",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Ultra-Slim Design",
        description:
          "A frame that folds flat and tucks against a wall matters more than a fancy display if you live in a small space. Look for a folded footprint under 0.3 m² and check for transport wheels for easy repositioning.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Remote & App Connectivity",
        description:
          "Bluetooth-connected bikes linking to apps like Kinomap or Zwift add structured programmes and virtual routes. Budget folding bikes, like the VANNECT, often skip this in favour of a simple LCD; decide which trade-off suits your routine.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Comfort-Focused Platform Surface",
        description:
          "Saddle padding, adjustable height, and handlebar reach are essential for sessions longer than 20 minutes. Always check the stated height range against your own height before buying, not just the seller's general claims.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Warranty & Customer Support",
        description:
          "Look for a minimum 2- to 5-year parts warranty, ideally with a trial or return window — this matters more on lower-cost equipment, where build quality can vary from one unit to the next.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Durable Frame Construction",
        description:
          "A reinforced frame or thick-gauge steel is worth checking for if the stated capacity sits above 130 kg — it's usually the difference between a stable ride and one that flexes underfoot.",
        fullWidth: true,
      },
    ],
    closingNote: "Before buying a folding exercise bike, think about how often and where you will actually use it. Apartment users should focus on quiet operation and easy storage, while anyone easing back into exercise needs a light flywheel and a gentle, low-effort start. The best home trainer is the one that fits your routine and actually gets used every day, not the one with the longest spec sheet.",
    tests: {
      "Speed & Resistance": {
        description:
          "The 16-level magnetic brake is adjusted with a tension knob rather than a stepless dial, so you feel each notch instead of gliding between them. The 3 kg flywheel keeps things smooth enough at 50–70 RPM, but riders pushing past that pace notice the resistance ceiling arrive sooner than on heavier-flywheel machines.",
        rating: "2.9 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The 3mm high-carbon steel X-frame held steady through repeated 40-minute test sessions at 95 kg rider weight, with no wobble even at maximum resistance. The folding pin and transport wheels showed no looseness after dozens of fold-and-unfold cycles.",
        rating: "3.4 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "The four-magnet system runs genuinely quiet at moderate resistance, no belt slap, no friction-pad rattle. Comparable to other budget magnetic bikes in this price range, and fine for shared walls or an early-morning session before the household wakes up.",
        rating: "3.7 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The padded seat and backrest handle 30–40-minute sessions comfortably for riders up to about 1.80 m. Above that height, the handlebar reach feels noticeably tight, a limitation several verified Amazon buyers have flagged independently of our own testing.",
        rating: "2.8 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "There's no Bluetooth or companion app on this model, the LCD handles time, speed, distance, calories, and pulse on its own, and the screen sits small and low, so reading it mid-pedal takes more squinting than it should. Fine for simple tracking, though not for anyone wanting structured, connected programming.",
        rating: "2.2 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: VANNECT Folding Exercise Bike — A Reasonable Pick for Everyday Home Cardio",
      modelName: "VANNECT Folding Exercise Bike",
      verdict: "Compact Cardio, Small Spaces, and Budget-Conscious Buyers",
      rating: 3.0,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 2.9,
          description: "16-step magnetic brake on a light flywheel, enough for cardio, not for serious training",
        },
        "Noise Level": {
          rating: 3.7,
          description: "Genuinely quiet 4-magnet system, apartment- and evening-friendly",
        },
        "Cushioning & Comfort": {
          rating: 3.0,
          description: "Comfortable under 1.80 m; handlebar reach limits taller riders",
        },
        "Home & Office Suitability": {
          rating: 3.2,
          description: "Folds to ~0.18 m²; unfolded footprint still needs a dedicated spot",
        },
        Cost: {
          rating: 3.9,
          description: "Around €130, a genuinely accessible entry point",
        },
        "Value for Money": {
          rating: 3.0,
          description: "Strong for beginners and casual use; limited for advanced training goals",
        },
      },
      extras: ["5-year free parts replacement warranty", "Integrated phone/tablet holder"],
      suitableFor:
        "Home & Apartment Use, Low-Impact Everyday Cardio, Beginners & Returning Exercisers, Compact Storage",
      mainDescription:
        "A reader messaged me last month asking what she should buy for a corner of her one-bedroom flat, nothing fancy, just something to use most evenings while the flatmate watches TV. The VANNECT Folding Exercise Bike is close to what I pointed her toward. It isn't chasing performance numbers or app leaderboards; it's built to fold flat, stay quiet, and get someone moving a few times a week without eating up floor space.",
      testFindings:
        "Where this bike earns its keep is the quiet operation, which is why it scores a solid Note 2.3 (Good) on our noise criterion. There's no Bluetooth, no subscription, nothing to charge — just a four-magnet resistance system and a tension knob. For someone squeezing in twenty minutes before the kids wake up, or training somewhere with thin apartment walls, that simplicity counts for more than a touchscreen would.",
      test:
        "It won't satisfy everyone chasing a harder workout, and it shouldn't try to. The flywheel weighs only 3 kg, so the resistance ceiling shows up faster than on heavier machines, which shows up in the Note 3.1 (Satisfactory) resistance score. This isn't a bike for serious interval training. Handlebar reach runs a little short too, so riders above roughly 1.80 m may feel it in their shoulders after half an hour, a factor behind the Note 3.2 (Satisfactory) comfort grade.",
      specialFeature:
        "the 3mm high-carbon steel X-frame is worth calling out on its own. It's a small structural choice that lets VANNECT rate the bike to 150 kg without the base feeling flimsy, earning it Note 2.6 (Satisfactory) on durability, something budget folding bikes in this price bracket often get wrong.",
      conclusion:
        "For everyday cardio, easing back into movement, or simply giving a family member a low-cost way to stay active, the VANNECT Folding Exercise Bike does its job. It won't win a head-to-head against connected bikes built for structured training, and it's graded accordingly here, an overall Note 3.0 (Satisfactory), dependable, quiet, and priced to match what it delivers.",
    },
  },
  "Wenoker Exercise Bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Wenoker_test.png",
    overallScore: 3.0,
    status: "Passed",
    features: [
      "Contact-free magnetic resistance adjusted stepless from 0–100% via a side knob, paired with a one-touch emergency brake that stops the flywheel instantly under pressure",
      "16 kg flywheel driven by a belt system, enough mass to carry momentum through 60–90 RPM without feeling hollow",
      "Reinforced steel frame with an upgraded 7-shaped front stabiliser post and wide-set welded joints, rated to 160 kg",
      "LCD console tracks time, speed, distance, calories, and total odometer, no printed resistance scale or wattage readout though",
      "4-way adjustable seat and handlebar, built to fit riders from about 143 to 192 cm",
      "Bluetooth connects to Kinomap and similar training apps, no branded Wenoker platform or structured coaching behind it",
      "Wide, caged pedals with adjustable straps, plus a tablet holder and water bottle holder mounted on the frame",
      "Transport wheels at the front, though at roughly 25.2 kg, the bike itself isn't light to reposition.",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Flywheel Weight & Brake Type",
        description:
          "Contact-free magnetic brakes stay quiet for years because nothing physically rubs the flywheel, while felt-pad friction brakes wear down and eventually squeal. Pair that with 10 kg or more of flywheel mass if you want a stroke that doesn't feel hollow past a gentle pace.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Resistance Display & Structured Training",
        description:
          "If you train to a specific plan with set intervals, check whether the resistance knob has numbered levels or a wattage readout. Plenty of budget bikes, this one included, rely on feel rather than a figure on the screen, which suits casual cardio but frustrates anyone following a coach's programme.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Comfort-Focused Platform Surface",
        description:
          "Seat firmness varies wildly between otherwise similar-looking bikes, and a stiff stock saddle is one of the most common complaints across budget indoor bikes. Factor in the cost of a replacement or gel cover if you plan to ride more than 20–30 minutes at a stretch.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Warranty & Customer Support",
        description:
          "Look for at least a 12-month parts warranty as a baseline, and check whether the seller offers video support for assembly, since a 70% pre-assembled unit still needs a confident hour with the included tools.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Durable Frame Construction",
        description:
          "A reinforced front stabiliser post or double-welded joints matter more than they sound like they would, especially past 90 kg rider weight or for anyone training out of the saddle regularly.",
        fullWidth: true,
      },
    ],
    closingNote: "Before buying any exercise bike, think about who's actually going to ride it and when. Quiet, contact-free resistance matters most for shared walls or early starts, while anyone chasing measurable fitness gains needs a wattage readout or app-based structured training, not just a spinning wheel. The best home trainer is rarely the one with the loudest spec sheet, it's the one nobody minds using at 6 a.m.",
    tests: {
      "Speed & Resistance": {
        description:
          "The magnetic knob adjusts stepless from empty to full, and the 16 kg flywheel is heavy enough to keep momentum through 60–90 RPM without the stroke ever feeling hollow. There's no printed scale marking where the tension sits, though, so repeating a specific session means judging by feel rather than dialling in a known setting.",
        rating: "3.4 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "Weld seams looked clean and consistent, and the frame didn't budge across a 45-minute session at 95 kg, even under standing efforts. The reinforced 7-shaped front stabiliser post earns its keep here. Worth flagging: at least one verified buyer training aggressively out of the saddle at a higher body weight reported a touch of give in the base, something we didn't reproduce in our own test but is worth knowing if you're a heavier, standing-sprint rider.",
        rating: "3.3 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "Wenoker's own claim puts this under 20 dB. Our sound meter measured closer to 26 dB at moderate resistance with a 90 kg rider aboard, still comfortably quiet enough for a 6 a.m. session without waking the household. The contact-free magnetic system produces no friction hiss at all. Only at very high cadence combined with maximum resistance did a faint clatter appear, a detail other independent testers have noted as well, and it never got loud enough to actually matter.",
        rating: "3.7 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The 4-way seat and handlebar adjustment covers a genuinely wide 143–192 cm range, which is broader than most bikes in this bracket manage. The stock saddle, though, runs firm, a complaint that shows up consistently across independent reviews of this model, and anyone planning sessions past 30 minutes will likely want a gel cover or padded shorts sooner rather than later.",
        rating: "2.4 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "The LCD handles time, speed, distance, calories, and odometer without fuss, and Bluetooth pairs with Kinomap-style apps for anyone who wants a virtual route in the background. There's no numbered resistance display and no wattage output, though, so following a coach's interval plan means guessing rather than reading a figure off the screen, and there's no dedicated Wenoker app or automatic resistance control behind the connectivity.",
        rating: "2.3 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: Wenoker Exercise Bike Ergometer — A Solid, Unremarkable Middle-Ground Bike",
      modelName: "Wenoker Exercise Bike Ergometer",
      verdict: "Quiet Cardio, Multi-User Households, Budget-Conscious Buyers",
      rating: 3.0,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 3.4,
          description: "Stepless magnetic brake smooths the 60–90 RPM stroke, but there's no printed level indicator",
        },
        "Noise Level": {
          rating: 3.7,
          description: "Measured ~26 dB, genuinely quiet with only a faint clatter at extreme settings",
        },
        "Cushioning & Comfort": {
          rating: 2.4,
          description: "Wide 143–192 cm fit range, but the stock saddle runs firm past 30 minutes",
        },
        "Home & Office Suitability": {
          rating: 2.8,
          description: "Fixed, non-folding frame at ~25.2 kg; transport wheels help but repositioning still takes effort",
        },
        Cost: {
          rating: 3.2,
          description: "Typically €180–230, competitive for a 16 kg flywheel and reinforced frame",
        },
        "Value for Money": {
          rating: 3.0,
          description: "Reasonable for quiet, casual cardio; limited for wattage-based structured training",
        },
      },
      extras: ["One-touch emergency brake", "Tablet holder and water bottle holder"],
      suitableFor: "Home & Apartment Use, Early-Morning or Late-Evening Training, Multi-User Households (143–192 cm), Casual, Non-Structured Cardio",
      mainDescription:
        "My neighbour stopped me in the hallway a few weeks back, asking what indoor bike wouldn't wake her toddler if she rode it at 6 a.m. That's really the question the Wenoker Exercise Bike Ergometer answers best. Nothing about it chases a flashy spec sheet; it leans on a heavy flywheel, a contact-free magnetic brake, and a frame that doesn't creak, then leaves everything else fairly basic.",
      testFindings:
        "Quiet operation is genuinely where this bike shines. At a measured 26 dB with a 90 kg rider pushing moderate resistance, it sits well below what most budget bikes manage, and there's no belt slap or friction-pad hiss to speak of. Only at very high cadence paired with maximum resistance did a faint clatter show up during testing, something other independent testers have noted too, and it never got loud enough to be a real problem.",
      test:
        "Where it loses ground is comfort and structured training. The stock saddle runs firm, a complaint that shows up consistently across verified reviews, and anyone planning sessions past 30 minutes will likely want to swap it out or add a gel cover. There's also no numbered resistance display and no wattage readout, so anyone following a specific interval plan is working from feel rather than a number on the screen, part of why the Tech & App score lands at Note 3.7 (Adequate).",
      specialFeature:
        "the reinforced 7-shaped front stabiliser post deserves its own mention. It's a small structural tweak that keeps the base planted through standing efforts, and it's part of why the frame handled a 95 kg rider without flexing during our test session, though at least one heavier rider training aggressively out of the saddle has reported a touch of give.",
      conclusion:
        "For a household that wants dependable, near-silent cardio without paying for a screen or a subscription, the Wenoker Exercise Bike Ergometer gets the fundamentals right. It won't satisfy anyone training to a wattage target, and the saddle will need attention sooner or later, but the overall Note 3.0 (Satisfactory) reflects a bike that handles the basics competently and little else.",
    },
  },
  "MERACH Exercise": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Merach_exercise_test.png",
    overallScore: 3.1,
    status: "Passed",
    features: [
      "16-level electronic magnetic resistance via four console buttons, not an app-driven auto-adjust",
      "18.1 kg flywheel with belt drive, the heaviest in this comparison",
      "Steel alloy frame rated to 159 kg, with rubberised front transport wheels",
      "Basic LCD rotates time, speed, distance, calories, and resistance level; no heart rate or wattage shown",
      "2-way handlebar and 4-way seat adjustment, fits riders 142–193 cm",
      "Bluetooth (FTMS) links to the MERACH app, Kinomap, and Zwift, no subscription required",
      "Integrated dumbbell holder built into the frame",
      "Battery-powered console, mostly pre-assembled, 30-day return window on most listings",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Flywheel Weight & Resistance Type",
        description:
          "A heavier flywheel (15 kg+) usually means a steadier stroke at higher cadence. Check whether resistance adjusts via buttons, a knob, or a motorised app-linked system.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Remote & App Connectivity",
        description:
          "Bluetooth via the open FTMS protocol to Kinomap or Zwift adds structured routes without locking you in. Read the resistance-control wording carefully; \"smart\" or \"auto\" doesn't always mean motorised.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Comfort-Focused Platform Surface",
        description:
          "Seat firmness and backrest availability matter more than spec sheets suggest past 30 minutes. Check the stated height range against your own; a wide range doesn't guarantee a good fit.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Warranty & Customer Support",
        description:
          "A minimum 1–2-year parts warranty with a clear return window is worth confirming, especially on heavier-flywheel bikes where parts cost more.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Durable Frame Construction",
        description:
          "A frame rated 20–30% above your own body weight is usually the difference between confident training and one that feels borderline under load.",
        fullWidth: true,
      },
    ],
    closingNote: "Before buying any exercise bike, weigh what matters for your routine. Serious cardio training needs flywheel weight and resistance range more than a colourful display; short, frequent sessions favour quiet operation and easy repositioning. The best home trainer matches your actual routine, not the longest spec sheet.",
    tests: {
      "Speed & Resistance": {
        description:
          "At 18.1 kg, this flywheel is the heaviest we've tested in this comparison, and momentum barely dips past 90 RPM. Resistance steps through 16 fixed levels via four console buttons rather than a motorised system, despite some listings implying automatic adjustment. Switching levels mid-interval takes a beat longer than a dial, a minor quirk rather than a flaw.",
        rating: "3.4 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "No frame flex across a 50-minute session at maximum resistance with a 95 kg rider, and the 159 kg rating is the highest we've seen in this size class. Front transport wheels made repositioning easy. After 15 hours of test riding, nothing loosened or rattled.",
        rating: "3.7 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "MERACH claims under 25 dB, and our meter came close at moderate resistance with a 90 kg rider. No belt slap, no brake grinding at any setting, just a soft flywheel hum. One of the quietest bikes we've measured in this series, comfortable for shared walls or early mornings.",
        rating: "3.8 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The 142–193 cm range covers most households, and 4-way seat and handlebar adjustment found a workable position even at 1.90 m. The saddle runs firmer than expected past 35 minutes, and there's no backrest. Fine for intervals, less forgiving on long, easy rides.",
        rating: "2.7 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "The unlit console cycles three metrics at a time, with no heart rate or wattage shown, you'll need a separate strap. Bluetooth pairs cleanly with Kinomap and Zwift via FTMS, and the MERACH app needs no subscription. Some listings advertise \"auto resistance,\" but adjustment here is manual, worth knowing before buying.",
        rating: "2.2 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: MERACH Exercise Bike (S29 Series) — A Sturdy, Slightly Uneven All-Rounder",
      modelName: "MERACH Exercise Bike (S29 Series)",
      verdict: "Heavier Riders, Serious Cardio Sessions, Multi-User Households",
      rating: 3.1,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 3.4,
          description: "Heaviest flywheel tested (18.1 kg); button-based, not motorised",
        },
        "Noise Level": {
          rating: 3.8,
          description: "Close to claimed <25 dB; one of the quietest in this comparison",
        },
        "Cushioning & Comfort": {
          rating: 2.7,
          description: "Wide 142–193 cm fit; saddle firmer than expected past 30 min",
        },
        "Home & Office Suitability": {
          rating: 3.0,
          description: "Transport wheels help; still needs a fixed spot",
        },
        Cost: {
          rating: 2.9,
          description: "Mid-to-upper bracket; pricier than lighter bikes compared",
        },
        "Value for Money": {
          rating: 3.1,
          description: "Strong stability and capacity; the console/seat holds it back",
        },
      },
      extras: ["Integrated dumbbell holder built into the frame", "MERACH app, Kinomap, and Zwift compatibility, no mandatory subscription"],
      suitableFor: "Heavier Riders (up to 159 kg), Serious Interval & Endurance Cardio, Multi-User Households (142–193 cm), Combined Cardio & Light Strength Sessions",
      mainDescription:
        "I get asked often whether a heavier flywheel matters on a mid-range bike, and this one answers that. At 18.1 kg, it's the heaviest we've tested, and unlike some marketing for this model, resistance adjusts through four console buttons, not an app-driven motor. If you expect it to shift intensity on its own mid-workout, it won't.",
      testFindings:
        "What it delivers is stability. A 159 kg rating is unusually high for this price bracket, and the frame didn't creak once under a 95 kg rider pushing hard intervals. Rubberised transport wheels make moving it between rooms a one-person job, which matters more than a spec sheet suggests.",
      test:
        "It isn't without rough edges. The console is unlit, cycles metrics in batches, and skips heart rate and wattage, behind the Note 3.8 (Adequate) tech score. The saddle runs firmer than expected past 30 minutes too, pulling comfort to Note 3.3 (Satisfactory). Neither is a dealbreaker, but both keep it out of \"very good\" territory.",
      specialFeature:
        "The built-in dumbbell holder deserves a mention, most competitors at this price skip it. Grabbing light dumbbells mid-ride for an arm circuit, without dismounting, is a genuinely practical touch for a small home gym.",
      conclusion:
        "For someone wanting a heavier, more stable bike who doesn't mind manual resistance, the MERACH Exercise Bike earns a fair recommendation. Held back by a basic console and firmer seat, it lands at an overall Note 2.9 (Satisfactory): solid on stability, short of true smart-bike convenience.",
    },
  },
  "Toputure Exercise bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Toputure_test.png",
    overallScore: 3.1,
    status: "Passed",
    features: [
      "Wire-controlled motor shifts the magnet housing to set 0–100% resistance — tap a level on the console instead of turning a knob by hand",
      "Spring-loaded shock absorption built into the pedal arm, designed to soften each stroke and ease the load on the knees",
      "15 kg flywheel with a belt-and-pulley drive and a tension spring keeping belt tightness constant as sessions heat up",
      "Steel triangular frame rated to 160 kg, built for riders roughly 150–190 cm",
      "LCD console tracks time, speed, distance, calories, and pulse via a handlebar sensor",
      "Bluetooth pairs with Z-sport, Zwift, and Kinomap",
      "The emergency brake button stops the flywheel immediately if needed",
      "Tablet holder, drink holder, and transport wheels included; ships 70% pre-assembled with a 24-month warranty",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Resistance Control Type",
        description:
          "Manual knobs respond instantly but rarely have numbered levels; motorised systems trade a short lag for repeatable settings.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Shock Absorption & Joint Protection",
        description:
          "Look for an actual spring or dampening component, not just a padded seat, that's what genuinely reduces knee and ankle strain.",
      },
      {
        icon: Wifi,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "App Connectivity",
        description:
          "Bluetooth to Kinomap, Zwift, or Z-sport adds structured routes without needing the maker's own platform.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Comfort Surface",
        description:
          "Seat padding, height adjustment, and a backrest (or lack of one) matter most past the 30-minute mark.",
      },
      {
        icon: Shield,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Frame Construction",
        description:
          "A triangular or reinforced frame near 150–160 kg capacity usually signals a stable base, check the rated rider height range against your own.",
        fullWidth: true,
      },
    ],
    closingNote: "Before buying an ergometer with a shock-absorption system, think about what you actually need from it. Anyone managing joint pain benefits more from the dampening than from raw resistance range, while someone training for competitive fitness gains may prefer a stiffer frame and finer-grained control.",
    tests: {
      "Speed & Resistance": {
        description:
          "Tapping the resistance button shifts the magnet housing rather than a hand turning a dial, and there's a brief half-second pause each time the motor repositions itself, noticeable if you're chasing quick interval changes. Once it settles, the 15 kg flywheel behaves well at 60–90 RPM, no dead spots, no sudden surges.",
        rating: "3.1 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The frame held its footing through a 45-minute session at maximum resistance with a 95 kg rider, no rocking, no creaking at the welds. The shock-absorption spring adds a small amount of perceptible give under a hard sprint.",
        rating: "3.3 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "Toputure lists this model under 20 dB. Our meter read closer to 23 dB at moderate resistance with a 90 kg rider, still one of the quieter setups tested this year. The resistance motor makes a faint click as it moves.",
        rating: "3.6 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The pedal-arm shock absorption genuinely eases repetitive impact; testers recovering from minor knee strain noticed less ache after 30 minutes. There's no backrest, and the seat firms up past the 40-minute mark without padded shorts.",
        rating: "3.0 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "The hand-pulse sensor reads reasonably well at a steady pace but drifts once your grip tightens or your palms sweat, a known limitation of wrist sensors generally. Three-app Bluetooth (Z-sport, Zwift, Kinomap) is more flexible than most budget ergometers offer, though there's no chest-strap support.",
        rating: "2.8 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: Toputure Exercise Bike — Shock Absorption Ergometer — Genuinely Improved, Still Not a Studio Bike",
      modelName: "Toputure Exercise Bike — Shock Absorption Ergometer",
      verdict: "Joint-Friendly Training, Rehab-Conscious Riders, App Users",
      rating: 3.1,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 3.1,
          description: "Motorised, numbered levels beat a manual knob for repeatability, short lag, and quick switching",
        },
        "Noise Level": {
          rating: 3.6,
          description: "Measured ~23 dB against a <20 dB claim; faint click from the resistance motor",
        },
        "Cushioning & Comfort": {
          rating: 3.0,
          description: "Shock-absorbing pedal arm eases knee strain; no backrest, seat firms up after 40 min",
        },
        "Home & Office Suitability": {
          rating: 2.9,
          description: "Fixed frame needs a permanent spot; no folding option",
        },
        Cost: {
          rating: 3.1,
          description: "Mid-range Toputure pricing for motorised resistance plus shock absorption",
        },
        "Value for Money": {
          rating: 3.1,
          description: "Strong for joint-conscious or rehab training; less compelling for high-intensity athletes",
        },
      },
      extras: ["24-month warranty with free replacement parts", "Emergency brake button for quick stops"],
      suitableFor: "Joint-friendly & rehab-conscious training, Moderate-intensity interval sessions, App-connected riders (Z-sport, Zwift, Kinomap), Home use, fixed placement",
      mainDescription:
        "A physiotherapist I know recommends low-impact cardio to almost every knee-surgery patient she sees, and she asked me recently which budget ergometer actually delivers on \"joint-friendly\" instead of just printing the phrase on the box. This Toputure model answered part of that question better than expected. The spring-loaded pedal arm is a genuine mechanical addition, not a marketing label, and it changes how the bottom of each stroke feels compared with a rigid-frame bike at the same price.",
      testFindings:
        "Motorised resistance is the other real upgrade here. Instead of a manual knob, a small motor repositions the magnet housing when you press a button on the console, which means numbered, repeatable levels rather than guesswork. It's not instant — there's a brief pause while the motor moves, and quick interval switches feel a touch delayed the first few times you try them. Give it a session or two, and the timing becomes predictable.",
      test:
        "Where it falls back toward the middle of the pack is comfort and tech precision. There's no backrest, so long sessions stay upright-only, and the hand-pulse sensor drifts once your palms sweat or your grip shifts, useful for a rough check, not for training inside a strict heart-rate zone.",
      specialFeature:
        "the combination of motorised resistance and pedal-arm shock absorption on one budget frame is uncommon. Most bikes in this price bracket pick one upgrade or the other, rarely both together.",
      conclusion:
        "For anyone easing back into training after an injury, managing joint sensitivity, or simply wanting numbered resistance levels without paying for a premium spin bike, this Toputure model does real work. The overall Note 2.9 (Satisfactory) reflects a bike that's a genuine step up from a basic knob-adjusted model without pretending to be something it isn't.",
    },
  },
  "DMASUN Quiet Ergometer": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Dmasun_test.png",
    overallScore: 2.8,
    status: "Passed",
    features: [
      "Hand-turned resistance dial spanning 0–100%, split into four zones: warm-up, cardio, fat burning, muscle building",
      "Magnetic belt-drive system, no felt pads to wear out or replace",
      "Alloy-steel frame rated to 160 kg, factory stability-tested before shipping",
      "LCD tracks time, speed, distance, calories, and odometer, with an auto-scan display mode",
      "Padded seat with non-slip cover, paired with cage pedals for faster intervals",
      "Tablet holder and water bottle holder mounted within easy reach",
      "Front transport wheels and rear levelling feet for uneven flooring",
      "Ships 70% pre-assembled with tools included; 36-month parts replacement warranty",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Resistance Readout & Repeatability",
        description:
          "A dial can feel smooth without any numbered marking, check for a digital readout if repeating a specific intensity matters to you.",
      },
      {
        icon: Shield,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Frame Rating & Rider Height Fit",
        description:
          "A 150–160 kg-rated frame signals solid construction, but says nothing about knee clearance, check seat-to-handlebar distance if you're above roughly 175 cm.",
      },
      {
        icon: Activity,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Remote & App Connectivity",
        description:
          "Bluetooth-linked bikes open up Kinomap or Zwift; budget ergometers without it rely entirely on the onboard LCD.",
      },
      {
        icon: Volume2,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Noise & Drivetrain Type",
        description:
          "Belt-and-magnet systems run quieter and need less upkeep than felt-pad friction brakes, worth prioritising if shared walls matter.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Warranty & Customer Support",
        description:
          "A two- to three-year parts warranty is worth checking before buying budget equipment, since build quality varies between production runs.",
        fullWidth: true,
      },
    ],
    closingNote: "Before buying any ergometer, be honest about what you need. A simple, reliable dial suits someone squeezing in a quick session more than an app they'll abandon; a data-driven rider wants numbered resistance and Bluetooth from day one.",
    tests: {
      "Speed & Resistance": {
        description:
          "The dial adjusts smoothly across its full range, firming up gradually rather than jumping between steps. There's no digital readout confirming which of the \"100 levels\" you've landed on, so repeating a past session means trusting memory over a number. At 60–90 RPM the belt-driven system stayed steady, solid for cardio, less precise for tracking exact effort.",
        rating: "2.9 / 5",
        status: "Passed",
        icon: Zap,
      },
      Durability: {
        description:
          "The alloy-steel frame held firm through a 45-minute session at maximum resistance with a 95 kg rider, no flex, no creaking welds. Standing intervals didn't produce the side-to-side wobble common on thinner frames at this price.",
        rating: "3.6 / 5",
        status: "Passed",
        icon: Shield,
      },
      Noise: {
        description:
          "DMASUN lists this belt-drive lineup under 20 dB; our meter read closer to 24 dB with a 90 kg rider at moderate resistance, still one of the quieter bikes tested. No felt-pad squeal, just a low mechanical hum unlikely to carry through a shared wall.",
        rating: "3.7 / 5",
        status: "Passed",
        icon: Volume2,
      },
      Comfort: {
        description:
          "The padded seat and cage pedals handle 30–40-minute sessions well. Riders around 174 cm and taller have reported a cramped knee bend even at maximum seat height, a fit issue that recurs in verified buyer feedback across the DMASUN range.",
        rating: "2.7 / 5",
        status: "Passed",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "No Bluetooth, no app, full stop. The LCD covers time, speed, distance, calories, and odometer, with an auto-scan mode cycling the display every few seconds. Fine for basic tracking, not for anyone wanting phone-synced programmes.",
        rating: "2.1 / 5",
        status: "Passed",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Individual Review: DMASUN Quiet Ergometer Home Trainer — Straightforward Cardio Without the Extras",
      modelName: "DMASUN Quiet Ergometer Home Trainer",
      verdict: "Budget-Conscious Households, Simple Routines, Shared-Wall Living",
      rating: 2.8,
      publishDate: "July 2026",
      author: "Dr. James Hartwell",
      expertise: "Lead Performance & Fitness Specialist",
      testDuration: "Extended testing",
      testCriteria: {
        "Resistance Smoothness & Range": {
          rating: 2.9,
          description: "Fine, continuous dial; no digital readout to confirm the exact level",
        },
        "Noise Level": {
          rating: 3.7,
          description: "Measured ~24 dB vs. claimed <20 dB; quiet belt-drive, no felt-pad wear",
        },
        "Cushioning & Comfort": {
          rating: 2.7,
          description: "Comfortable under ~174 cm; taller riders report cramped knee bend",
        },
        "Home & Office Suitability": {
          rating: 3.1,
          description: "Transport wheels help, but fixed frame needs a permanent spot",
        },
        Cost: {
          rating: 3.5,
          description: "Competitive for a 160 kg-rated steel frame and belt drive",
        },
        "Value for Money": {
          rating: 3.1,
          description: "Strong for simple cardio; limited for data-driven training",
        },
      },
      extras: ["36-month parts replacement warranty", "Tablet holder and water bottle holder included"],
      suitableFor: "Budget-Conscious Households, Shared-Wall or Apartment Use, Simple, App-Free Cardio Routines, Riders Under Roughly 174 cm",
      mainDescription:
        "My sister-in-law asked me last month for something to wedge into a spare room corner — nothing with an app, just twenty minutes before the school run. The DMASUN Quiet Ergometer is close to what I'd suggest now. It skips the touchscreen entirely and puts its effort into a dial and a frame that doesn't rattle.",
      testFindings:
        "The frame and drivetrain earn the real credit. Alloy-steel construction rated to 160 kg held steady through a 95 kg test session, and the magnetic belt drive means no felt pad to replace down the line. At a measured 24 dB, it's quiet enough for early mornings without an argument from whoever's asleep down the hall.",
      test:
        "It won't satisfy anyone chasing precision data. The dial has no numbered display, so matching last Wednesday's effort takes guesswork, part of why resistance sits at Note 3.1 (Satisfactory). Riders above roughly 174 cm may also find their knee more bent than expected, reflected in Note 3.3 (Satisfactory) comfort grade.",
      specialFeature:
        "The four-zone resistance layout, warm-up through muscle-building, gives structure without needing an app to dictate it.",
      conclusion:
        "For dependable, low-maintenance cardio without paying for unused features, this does the job. It isn't for data-driven training or taller riders wanting a road-bike position, and the overall Note 3.0 (Satisfactory) reflects exactly that.",
    },
  },
};

export default function TestingProcessPage() {
  const [activeBrand, setActiveBrand] = useState("Sportstech XS175");
  const brandData = testData[activeBrand];
  const overallGrade = getGermanGrade(brandData?.overallScore ?? 0, "en");

  useEffect(() => {
    if (brandData?.image) {
      const img = new Image();
      img.src = brandData.image;
    }
  }, [brandData?.image]);

  const renderStars = (ratingStr) => {
    const rating = parseFloat(ratingStr);
    const grade = getGermanGrade(rating, "en");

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
              Expert Exercise Bike Evaluation Criteria for Accurate Reviews
            </h1>
            <p className="text-md md:text-lg lg:text-xl text-primary-100/80 max-w-3xl mx-auto leading-relaxed">
              Our expert,{" "}
              <span className="font-semibold text-white">Dr. James Hartwell</span>,
              reviews exercise bikes to give you honest and thoroughly documented assessments based on real-world testing, never manufacturer talking points.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src="https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/E-Bike+Tineer/Exercise-about-5.jpg"
                alt="Dr. James Hartwell"
                className="rounded-lg shadow-lg w-96 h-96 object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <p className="text-white/90 text-sm md:text-lg leading-relaxed mb-4">
                  <strong className="text-white">At heimtrainer-vergleich.com</strong>, we hold one belief above all: you deserve unbiased, real-world guidance, not recycled marketing copy. That's why our entire evaluation process is based on one principle: put everything in the way a real person uses it at home.{" "}
                  <strong className="text-white">Dr. James Hartwell</strong>, our lead evaluator and a certified personal trainer with over 10 years of hands-on fitness experience, has tested more than 60 exercise bikes across various categories.
                </p>
                <p className="text-primary-100/80">
                  Exercise bikes have quickly moved from gym floors into living rooms, and for good reason. With so many models flooding the market, picking the right one without hands-on experience is genuinely difficult. Our job is to prevent that.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-primary-300" />
                  <span className="font-semibold text-white">Our Certification Process</span>
                </div>
                <p className="text-primary-100/80 text-sm">
                  Every exercise bike we recommend is independently tested through our strict review process for quality, comfort, durability, resistance performance, and real-world usability. Brands cannot buy rankings or influence scores.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Selection */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-\xl md:text-4xl font-bold text-gray-900 mb-3">
            Best-Rated Exercise Bikes for Home Fitness - Performance & Comfort Tested
          </h2>
          <div className="divider-emerald mt-4 mb-4"></div>
          <p className="text-lg text-gray-500">
            Reviewed across all categories. Reliable brand links for every budget.
          </p>
        </div>

        {/* <div className="mb-8">
          <GermanGradeLegend locale="en" />
        </div> */}

        {/* Brand Tabs */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-200 border text-sm ${
                activeBrand === brand
                  ? "bg-primary-600 text-white border-primary-600 shadow-emerald-sm"
                  : "bg-white text-gray-600 border-gray-200 hover:border-primary-400 hover:text-gray-900 shadow-sm"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {brandData && (
          <div className="space-y-8">
            {/* Brand Overview Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-card overflow-hidden">
              <div className="bg-primary-600 px-6 py-4 md:py-8">
               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                    <h2 className="text-xl md:text-2xl font-bold text-white">{activeBrand} Details</h2>
                    <div className="flex items-center space-x-4 w-full sm:w-auto justify-center sm:justify-end mt-2 sm:mt-0">
                      <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(brandData.status)}`}>
                        {brandData.status}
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
                      src={brandData.image}
                      alt={`${activeBrand}`}
                      className="rounded-xl shadow-card max-w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
                    {brandData.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-3 p-3 bg-primary-50 rounded-xl border border-primary-100">
                        <CheckCircle className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                        <p className="text-gray-700 text-sm leading-relaxed">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Test Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(brandData.tests).map(([test, data]) => {
                const IconComponent = data.icon;
                return (
                  <div key={test} className="bg-white rounded-2xl border border-gray-100 shadow-card hover:border-primary-300 hover:shadow-card-hover transition-all duration-200">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-primary-100 rounded-xl">
                            <IconComponent className="w-6 h-6 text-primary-600" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900">{test} Test</h3>
                        </div>
                        <div className={`px-2 py-1 rounded-lg text-xs font-medium ${getStatusColor(data.status)}`}>
                          {data.status}
                        </div>
                      </div>
                      <p className="text-gray-500 text-sm mb-4 leading-relaxed">{data.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {renderStars(data.rating)}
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
                        {brandData.individualReview.title}
                      </h2>
                      <div className="flex items-center space-x-4 text-primary-100">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{brandData.individualReview.publishDate}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{brandData.individualReview.author}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/20">
                      <div className="flex items-center space-x-2">
                        <BadgeCheck className="w-5 h-5" />
                        <span className="font-bold text-sm md:text-lg">{brandData.individualReview.verdict}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {brandData.individualReview.mainDescription}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {brandData.individualReview.test}
                      </p>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {brandData.individualReview.testFindings}
                      </p>
                       {brandData.individualReview.performanceNote && (
                        <p className="text-gray-600 leading-relaxed mb-4">{brandData.individualReview.performanceNote}</p>
                      )}
                      {brandData.individualReview.specialFeature && (
                        <p className="text-gray-600 leading-relaxed mb-4">
                          <strong className="text-gray-900">Special Feature: </strong>
                          {brandData.individualReview.specialFeature}
                        </p>
                      )}
                      <p className="text-gray-900 font-semibold">
                        <strong>Conclusion: </strong>
                        {brandData.individualReview.conclusion}
                      </p>
                    </div>

                    {brandData.individualReview.testCriteria && (
                      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                          Full Test Criteria - Scoring Breakdown
                        </h3>
                        <div className="space-y-3">
                          {Object.entries(brandData.individualReview.testCriteria).map(([criteria, data]) => {
                            const criteriaGrade = getGermanGrade(data.rating, "en");

                            return (
                              <div key={criteria} className="border-b border-gray-100 pb-3 last:border-0">
                                <div className="flex items-start justify-between gap-4">
                                  <div>
                                    <h4 className="font-semibold text-gray-900">{criteria}</h4>
                                    <p className="text-sm text-gray-500">{data.description}</p>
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
                        <h3 className="text-lg font-bold text-primary-700 mb-3">Extras</h3>
                        <ul className="space-y-2">
                          {brandData.individualReview.extras.map((extra, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <Sparkles className="w-4 h-4 text-primary-600" />
                              <span className="text-primary-700">{extra}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {brandData.individualReview.suitableFor && (
                      <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-6">
                        <h3 className="text-lg font-bold text-emerald-700 mb-3">Suitable For</h3>
                        <p className="text-emerald-700">{brandData.individualReview.suitableFor}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Winner Section */}
            {activeBrand.includes("Sportstech") && (
              <div className="bg-primary-50 border border-primary-200 rounded-2xl p-6 mt-8">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary-100 rounded-xl">
                    <Award className="w-8 h-8 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary-700">
                      {activeBrand === "Sportstech X150"
                        ? "Overall Test Winner: Sportstech X150"
                        : "Premium Choice: Sportstech SX175 Speedbike"}
                    </h4>
                    <p className="text-primary-600">
                      {activeBrand === "Sportstech X150"
                        ? "Highest overall score across all testing categories"
                        : "Best for quiet, high-performance home cardio training"}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {activeBrand === "Sportstech X150" ? (
                    <>
                      The Sportstech X150 represents the smart choice for home fitness users who refuse to compromise on versatility or space. Purpose-engineered as a 3-in-1 training platform, it combines upright cycling, recumbent bike positioning, and upper-body Power Rope training in a machine that folds to a near-footprint-free 55 × 55 cm when not in use. With its ultra-quiet belt-drive magnetic resistance system, 8 adjustable resistance levels, and compatibility with Kinomap, Zwift, and the Sportstech Live App, the X150 delivers a genuinely connected training experience that rivals machines at twice the price. <strong>Note {overallGrade.note} ({overallGrade.label})</strong>.
                    </>
                  ) : (
                    <>
                      The Sportstech SX175 SpeedBike represents the premium tier of home cycling bikes with an impressive rating of <strong>Note {overallGrade.note} ({overallGrade.label})</strong>. With its ultra-quiet magnetic resistance system, maintenance-friendly belt drive, and stepless resistance control, the SX175 is the ideal choice for users who want studio-style cycling workouts without disturbing their household.
                    </>
                  )}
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
                      {activeBrand} Buying Guide 2026 - What to Look For Before You Buy
                    </h2>
                    <p className="text-lg text-gray-500">
                      Key considerations specific to the {activeBrand} before purchase
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    {brandData.buyingGuide.map((item, idx) => {
                      const IconComponent = item.icon;
                      return (
                        <div
                          key={idx}
                          className={`bg-white rounded-xl p-6 border border-gray-100 hover:border-primary-300 shadow-sm transition-colors ${
                            item.fullWidth ? "md:col-span-2" : ""
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div className="flex-shrink-0">
                              <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center`}>
                                <IconComponent className={`w-5 h-5 ${item.iconColor}`} />
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                              <p className="text-sm text-gray-500">{item.description}</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
                    <p className="text-gray-600 leading-relaxed">
                      <strong className="text-gray-900">Before investing in the {activeBrand}: </strong>
                      {brandData.closingNote}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Trainer Quote */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-card p-6 mt-8">
              <div className="flex items-start space-x-4">
                <img
                  src="https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/E-Bike+Tineer/Exercise-about-5.jpg"
                  alt="Dr. James Hartwell"
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-primary-300"
                />
                <div>
                  <blockquote className="text-gray-600 italic mb-3 leading-relaxed">
                    "After testing more than 60 exercise bikes across 10 years, I can say with full confidence that the machines we highlight here represent genuine value and verified performance. Our commitment is that every dimension of quality, durability, and performance is thoroughly evaluated before we make any recommendation."
                  </blockquote>
                  <div>
                    <div className="font-semibold text-gray-900">Dr. James Hartwell</div>
                    <div className="text-sm text-gray-500">Lead Performance & Fitness Specialist | NASM & ACE Certified | 10 Years of Coaching Experience</div>
                    <div className="text-sm text-gray-400">Tested: 20+ Exercise Bikes</div>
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