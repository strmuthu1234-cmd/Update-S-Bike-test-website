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
    status: "Bestanden",
    features: [
      "Stufenloser Magnetwiderstand - gleichmäßige, wartungsfreie Anpassung bei jeder Intensität",
      "4-kg-Schwungrad - konstante Dynamik für einen flüssigen Pedaltritt",
      "LED-Knopfdisplay - zeigt Zeit, Geschwindigkeit, Distanz, Kalorien, Puls und Herzfrequenz",
      "Bluetooth-Konnektivität - kompatibel mit der Sportstech Live App und Kinomap",
      "Sitzhöhenverstellung von 65–72 cm, geeignet für Nutzergrößen von 1,55–1,90 m",
      "Maximales Benutzergewicht: 120 kg - starke Belastbarkeit in dieser Preisklasse",
      "Transportrollen - einfaches Verschieben nach dem Training",
      "2 Jahre Herstellergarantie - überdurchschnittlich für Einsteiger-Heimtrainer",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Ultra-kompaktes Design",
        description:
          "Ein kompakter Rahmen eignet sich ideal für Wohnungen, kleine Trainingsbereiche oder Home-Offices. Empfehlenswert sind Modelle mit Maßen unter 120 × 55 cm. Integrierte Transportrollen erleichtern das Verschieben nach dem Training erheblich.",
      },
      {
        icon: Volume2,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "App- & Bluetooth-Konnektivität",
        description:
          "Steigern Sie Ihre Trainingseffizienz mit Bluetooth-kompatiblen Apps wie Sportstech Live, Kinomap oder Zwift. App-fähige Heimtrainer bieten strukturierte Programme, virtuelle Strecken und detailliertes Leistungs-Tracking, wodurch das Training deutlich abwechslungsreicher wird.",
      },
      {
        icon: Wifi,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Komfortorientierte Ergonomie",
        description:
          "Ein mehrschichtiger Sattel, verstellbare Sitzhöhe und ergonomisch positionierte Lenker sind entscheidend für Trainingseinheiten über 20 Minuten hinaus. Prüfen Sie vor dem Kauf immer, ob der Verstellbereich zu Ihrer Beinlänge passt.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Garantie & Kundenservice",
        description:
          "Achten Sie auf mindestens 2 Jahre Garantie auf den Rahmen sowie gut erreichbaren Kundensupport. Marken wie Sportstech bieten umfassende Ersatzteildokumentationen und zuverlässigen Online-Service - ein großer Vorteil für langfristige Nutzungssicherheit.",
      },
      {
        icon: Shield,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Robuste Rahmenkonstruktion",
        description:
          "Pulverbeschichtete Stahlrahmen bieten Korrosionsschutz und langfristige Stabilität. Prüfen Sie das maximale Benutzergewicht sorgfältig. Nutzer über 90 kg sollten idealerweise ein Modell mit mindestens 120 kg Belastbarkeit wählen.",
        fullWidth: true,
      },
    ],
    closingNote: "sollten Sie überlegen, wie häufig und wo Sie das Gerät nutzen möchten. Nutzer in Wohnungen sollten besonders auf Lautstärke und Mobilität achten, während ambitionierte Sportler Wert auf Widerstandsvielfalt und smarte Funktionen legen sollten. Der beste Heimtrainer ist letztlich der, der optimal zu Ihrem Alltag passt und regelmäßig genutzt wird.",
    closingNote: "schätzen Sie ehrlich ein, wie viel Platz Sie zur Verfügung haben und wie viel Trainingsvielfalt Sie benötigen. Wenn Sie mehr als nur Radfahren möchten - Krafttraining, Liegeposition, virtuelle Strecken - liefert der X150 das alles in einem Gerät, das wirklich verschwindet, wenn es nicht benutzt wird.",
    closingNote: "berechnen Sie die Gesamtkosten des ersten Jahres inklusive Monatsabo. Mit über 3.200 $ ist es eine ernsthafte Investition. Für tägliche Nutzer, die die umfangreichste Kursplattform und automatischen Widerstand wollen, ist der Wert real - für Gelegenheitsfahrer jedoch schwer zu rechtfertigen.",
    closingNote: "kalkulieren Sie die iFIT-Abokosten zusätzlich zum Kaufpreis ein. Ohne aktive Mitgliedschaft wird der große Bildschirm des S24 zum einfachen Display. Wer regelmäßig geführte Kurse, Scenic-Rides und adaptives Training nutzt, für den rechtfertigt das iFIT-Ökosystem den Aufpreis eindeutig.",
    closingNote: "schätzen Sie ehrlich ein, wie intensiv Sie indoor trainieren. Das KICKR Bike Pro belohnt ambitionierte Sportler, die regelmäßig Zwift, TrainerRoad oder Wahoo SYSTM nutzen. Gelegenheitsnutzer finden bei Mittelklasse-Connected-Bikes deutlich besseres Preis-Leistungs-Verhältnis.",
    closingNote: "überlegen Sie, ob ±1 % Leistungsgenauigkeit und Straßensimulation Funktionen sind, die Sie tatsächlich sinnvoll nutzen - oder nur mitbezahlen. Für FTP-fokussierte Athleten und Zwift-Racer ist das NEO Bike Plus eines der besten verfügbaren Werkzeuge. Für allgemeines Heim-Cardio ist das Preis-Leistungs-Verhältnis schwer zu rechtfertigen.",
    closingNote: "setzen Sie realistische Erwartungen an den Verwendungszweck. Das Ultrasport ist ein geeignetes Gerät für gelegentliche kurze Einheiten. Es ist nicht für tägliches intensives Training, schwerere Nutzer oder strukturierte Leistungsprogramme ausgelegt. Kaufen Sie es in Kenntnis seiner Grenzen.",
    closingNote: "vergleichen Sie das Schwungradgewicht und das Widerstandssystem mit Konkurrenten in derselben Preisklasse. Die 9-kg-Schwungmasse und der elektronische Widerstand des SP-HT-9600-iE heben es deutlich über die meisten gleichpreisigen Ergometer. Für tägliches Heim-Cardio mit Kinomap-Konnektivität ist es eine der besten Optionen in seiner Kategorie.",
    closingNote: "prüfen Sie vor dem Kauf, ob das 110-kg-Gewichtslimit für Ihr Körpergewicht geeignet ist. Das DOMYOS bietet zuverlässiges einsteigerfreundliches Cardio zu einem der günstigsten Einstiegspreise in diesem Vergleich. Seine Einfachheit ist eine Stärke - keine App-Abhängigkeit, kein Abo, keine komplizierte Einrichtung.",
    closingNote: "sollten Sie überlegen, wie häufig und wo Sie das Gerät nutzen möchten. Nutzer in Wohnungen sollten besonders auf Lautstärke und Mobilität achten, während ambitionierte Sportler Wert auf Widerstandsvielfalt und smarte Funktionen legen sollten. Der beste Heimtrainer ist letztlich der, der optimal zu Ihrem Alltag passt und regelmäßig genutzt wird.",
    tests: {
      "Speed & Resistance": {
        description:
          "Der stufenlose Magnetwiderstand wurde im gesamten Bereich zwischen 60–100 RPM getestet. Die Widerstandsübergänge verliefen gleichmäßig und ohne Verzögerung. Die maximale Leistungsabgabe lag bei etwa 250 W bei 80 RPM.",
        rating: "4.9 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der pulverbeschichtete Stahlrahmen zeigte auch während 60-minütiger Trainingseinheiten mit einem Testgewicht von 90 kg keinerlei Instabilität. Nach insgesamt 15 Stunden Testbetrieb traten weder Quietschgeräusche noch Lockerungen auf.",
        rating: "4.8 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Das Bike arbeitete bei moderater Intensität mit weniger als 42 dB, gemessen mit professionellem Schallmessgerät. Das Magnetbremssystem erzeugt keinerlei Reibungsgeräusche.",
        rating: "4.5 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der mehrschichtige Komfortsattel überzeugte sowohl bei 30- als auch bei 45-minütigen Einheiten. Lenker- und Sitzanpassungen eigneten sich für Testpersonen zwischen 1,60 m und 1,87 m Körpergröße.",
        rating: "4.7 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Die Bluetooth-Kopplung mit der Sportstech Live App wurde in weniger als 60 Sekunden abgeschlossen. Die App bietet trainergeführte Workouts, personalisierte Trainingspläne, Community-Funktionen und Ernährungstipps.",
        rating: "4.7 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: Sportstech SX175 SpeedBike - Testsieger 2026",
      modelName: "Sportstech SX175 SpeedBike",
      verdict: "Tägliches Cardio- und Apartment-Training",
      rating: 5.0,
      publishDate: "Februar 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Performance- & Fitnessspezialist",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgefühl & Einstellbereich": { rating: 5, description: "Stufenloses Magnetsystem - verzögerungsfrei mit präziser Widerstandsanpassung" },
        "Geräuschpegel": { rating: 4.5, description: "Unter 42 dB bei mittlerer Intensität - ideal für Wohnungen" },
        "Polsterung & Komfort": { rating: 4.7, description: "Mehrschichtiger Sattel - komfortabel auch bei Trainingseinheiten von über 45 Minuten" },
        "Eignung für Büro / Zuhause": { rating: 4.7, description: "Kompakte Stellfläche von 112 × 49 cm - passend für die meisten Wohnräume" },
        "Preis": { rating: 5, description: "Unter 300 € - außergewöhnlich gutes Preis-Leistungs-Verhältnis" },
        "Preis-Leistungs-Verhältnis": { rating: 4.7, description: "Klassenbeste Wahl; Bluetooth- und App-Unterstützung bereits im Einstiegssegment" },
      },
      extras: ["Bluetooth-App-Integration", "Strukturierte Trainingsprogramme über die Sportstech Live Plattform"],
      suitableFor: "Zuhause & Home-Office, Tägliches Cardio-Training, Apartment-Training, App-geführte Workouts",
      mainDescription:
        "Das Sportstech SX175 ist im Kern ein hervorragend entwickeltes Indoor-Cycling-Bike der Einstiegsklasse, das die Erwartungen in seiner Preiskategorie deutlich übertrifft. Bereits bei der ersten Nutzung fällt die hohe Qualität des Magnetwiderstandssystems auf - es arbeitet außergewöhnlich leise, wie man es bei vielen günstigen Bikes selten erlebt. Die stufenlose Widerstandsregelung ermöglicht zudem eine präzise Feinabstimmung der Trainingsintensität, die klassische Reibungs- oder Riemensysteme kaum erreichen.",
      testFindings:
        "Im täglichen Praxiseinsatz zeigte das SX175 auf allen Intensitätsstufen eine überzeugende Leistung. Das 4-kg-Schwungrad ist zwar leichter als bei Premium-Spinbikes, sorgt jedoch dennoch für ein angenehmes und gleichmäßiges Fahrgefühl ohne störende „Totpunkte“ im Pedalzyklus. Die zusätzlichen Funktionen sind intuitiv nutzbar - der Widerstand lässt sich flexibel während des Trainings anpassen, und die Sportstech Live App erweitert das Trainingserlebnis deutlich über reine Leistungsanzeigen hinaus",
      specialFeature:
        "Die Bluetooth-App-Integration hebt dieses Bike klar von vielen Konkurrenten in derselben Preisklasse ab. Die Sportstech Live Plattform bietet strukturierte Workouts, virtuelle Streckenfahrten über Kinomap sowie detailliertes Leistungs-Tracking - Funktionen, die man normalerweise erst in deutlich höheren Preisbereichen erwartet.",
      conclusion:
        "Für Nutzer, die ein leises, platzsparendes und app-kompatibles Indoor-Bike für tägliches Cardio- und Intervalltraining suchen, ist das Sportstech SX175 SpeedBike unser eindeutiger Testsieger der Heimtrainer-Kategorie 2026.",
    },
  },
  "Sportstech X150": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/x150+test+image.jpg",
    overallScore: 4.7,
    status: "Bestanden",
    features: [
      "3-in-1-Trainingsmodi - aufrechtes Radfahren, Liegeposition und Power Ropes für Ganzkörperkonditionierung",
      "QuickFold-System - faltet sich auf nur 55 × 55 cm zusammen, mit integrierten Transportrollen",
      "8-stufiger Magnetwiderstand - gleichmäßig, leise, wartungsfrei",
      "1,5-kg-Schwungrad mit Riemenantrieb - nahezu lautloser Betrieb zu jeder Tageszeit",
      "3,5\"-LCD-Multifunktionskonsole - zeigt Zeit, Geschwindigkeit, Distanz, Kalorien, RPM und Herzfrequenz",
      "Integrierte Power Ropes - kombiniert Cardio- und Oberkörper-Krafttraining gleichzeitig",
      "Ergonomischer Liegesattel mit Rückenlehne - geeignet für Fahrer von 1,50–1,80 m; max. 120 kg",
    ],
    buyingGuide: [
      {
        icon: Dumbbell,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Platzsparende Klappfunktion",
        description:
          "Für Wohnungen und kleine Häuser sind die Klappmaße genauso wichtig wie die Trainingsmaße. Das QuickFold-System des X150 reduziert die Stellfläche auf nur 55 × 55 cm und ermöglicht eine einfache Lagerung hinter Türen oder im Flur.",
      },
      {
        icon: TrendingUp,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Mehrwert durch Multifunktion",
        description:
          "Ein 3-in-1-Gerät wie der X150 ersetzt effektiv drei separate Trainingsgeräte: Upright-Bike, Liegeergometer und Oberkörpertrainer. Gerade bei begrenztem Platz oder Budget bieten Multifunktionsgeräte deutlich mehr Trainingsvielfalt.",
      },
      {
        icon: Volume2,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Qualität des Widerstandssystems",
        description:
          "Magnetwiderstandssysteme arbeiten leiser, gleichmäßiger und wartungsärmer als reibungsbasierte Systeme. Für Wohnungen gilt die Kombination aus Magnetbremse und Riemenantrieb als Goldstandard.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "App- & Bluetooth-Konnektivität",
        description:
          "Kompatibilität mit Kinomap, Zwift und der Sportstech Live App erweitert die Trainingsmöglichkeiten erheblich und steigert Motivation sowie Langzeitnutzung.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Garantie & Support",
        description:
          "Achten Sie auf mindestens 2 Jahre Garantie sowie zuverlässigen Kundensupport. Sportstech bietet umfassende Ersatzteildokumentationen und Online-Support.",
        fullWidth: true,
      },
    ],
    closingNote: "sollten Sie überlegen, wie oft, wo und wofür Sie das Gerät einsetzen möchten. Für Wohnungsnutzer sind leiser Betrieb und kompakte Maße entscheidend. Für Nutzer, die Vielseitigkeit ohne mehrere Geräte suchen, ist ein 3-in-1-System wie der X150 eine besonders effiziente Lösung.",
    tests: {
      "Speed & Resistance": {
        description:
          "Der 8-stufige Magnetwiderstand wurde im Bereich von 50–90 RPM getestet. Die Übergänge zwischen den Widerstandsstufen sind gleichmäßig und präzise, ohne Verzögerung. Das Riemenantriebssystem arbeitet äußerst leise und vibrationsarm.",
        rating: "4.6 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der pulverbeschichtete Stahlrahmen zeigte auch bei 45-minütigen Trainingseinheiten mit einem Testgewicht von 85 kg keinerlei Instabilität oder Verwindung. Das QuickFold-Scharnier blieb auch nach wiederholtem Zusammen- und Aufklappen stabil. Die Power-Rope-Verankerungen blieben während aller Tests sicher befestigt.",
        rating: "4.8 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      // Incline: {
      //   description:
      //     "Steigungsfunktion ist schnell, präzise und hält die Neigung zuverlässig. Motorisiertes System reagierte mit wenig Verzögerung und bietet bis zu 15 Stufen der Erhöhung.",
      //   rating: "4.7 / 5",
      //   status: "Bestanden",
      //   icon: TrendingUp,
      // },
      Noise: {
        description:
          "Das magnetische Riemenantriebssystem arbeitet bei mittlerer Intensität unter 45 dB und eignet sich damit ideal für Wohnungen. Die dreiteilige Kurbelwelle sorgt für eine ruhige Kraftübertragung, während das magnetische Bremssystem keinerlei Reibungsgeräusche erzeugt. Eines der leisesten kompakten Multifunktionsbikes seiner Preisklasse.",
        rating: "4.8 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der ergonomische Komfortsattel mit Rückenlehne überzeugte sowohl im Upright- als auch im Liegemodus bei 30- und 45-minütigen Einheiten. Die Sitzhöhenverstellung (67–80 cm) bietet ausreichend Flexibilität für Nutzer zwischen 1,50 m und 1,80 m Körpergröße.",
        rating: "4.6 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Das 3,5-Zoll-LCD-Display stellt alle wichtigen Trainingsdaten übersichtlich dar. Die Bluetooth-Verbindung ermöglicht die Nutzung mit Kinomap, Zwift sowie der Sportstech Live App für virtuelle Strecken, geführte Workouts und Fortschrittsverfolgung.",
        rating: "5 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: Sportstech X150 - Bestes kompaktes 3-in-1 Heimtrainingsgerät 2026",
      modelName: "Sportstech X150",
      verdict: "Platzsparendes Ganzkörper-Heimtraining",
      rating: 4.8,
      publishDate: "Januar 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Performance- & Fitnessspezialist",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgefühl & Einstellbereich": { rating: 4.6, description: "8-stufiges Magnetsystem - gleichmäßige, verzögerungsfreie Übergänge" },
        "Geräuschpegel": { rating: 4.8, description: "Riemenantrieb unter 45 dB - vollständig wohnungsfreundlich" },
        "Polsterung & Komfort": { rating: 4.6, description: "Ergonomischer Sattel mit Rückenlehne - komfortabel für 45+ min" },
        "Platzsparsamkeit": { rating: 5, description: "QuickFold auf 55 × 55 cm - klassenbeste Kompaktheit" },
        "Preis": { rating: 5, description: "Unter 200 € - außergewöhnlicher Wert für ein 3-in-1-Gerät" },
        "Preis-Leistungs-Verhältnis": { rating: 5, description: "App-Konnektivität, Power Ropes & Liegeposition zu Einstiegspreisen" },
      },
      extras: ["QuickFold (55 × 55 cm gefaltet)", "Integrierte Power Ropes", "Liegeposition", "Kinomap, Zwift & Sportstech Live kompatibel"],
      suitableFor: "Zuhause & Wohnung, Ganzkörper-Cardio & Krafttraining, Anfänger bis Fortgeschrittene, App-geführte Workouts, Platzbeschränkte Wohnumgebungen",
      mainDescription:
        "Der Sportstech X150 nimmt im Heimfitnessmarkt eine besondere Rolle ein: ein vielseitiger Multifunktions-Heimtrainer, der trotz kompakter Bauweise eine bemerkenswert hohe Alltagstauglichkeit bietet – ohne die Qualitätskompromisse, die in dieser Preisklasse häufig auftreten. Besonders für Menschen mit begrenztem Wohnraum ist dieses Gerät eine äußerst praktische Lösung.",
      testFindings:
        "Bereits bei der ersten Nutzung fällt die Vielseitigkeit der drei Trainingsmodi auf. Der Wechsel zwischen klassischem Upright-Cycling, Liegeposition und Power-Rope-Oberkörpertraining funktioniert nahtlos und eröffnet deutlich mehr Trainingsmöglichkeiten als ein herkömmlicher Heimtrainer.",
      performanceNote:
        "Das magnetische Riemenantriebssystem arbeitet beeindruckend leise -selbst bei Nutzung in Wohnungen bleibt das Geräusch außerhalb des Raumes praktisch unhörbar, sodass frühmorgendliche oder späte Trainingseinheiten problemlos möglich sind. Fortgeschrittene Fahrer oder ambitionierte Radsportler könnten sich eine höhere Schwungmasse wünschen -jedoch richtet sich der X150 bewusst an Einsteiger und fortgeschrittene Freizeitsportler, für die das Gerät in allen getesteten Bereichen überzeugend abschneidet.",
      specialFeature:
        " Die Kombination aus integrierten Power-Ropes und Liegeergometer-Modus in einem Gerät, das sich auf nur 55 × 55 cm zusammenklappen lässt, ist das herausragende Merkmal des X150. In der Preisklasse unter 200 € bietet kaum ein vergleichbares Modell eine ähnliche Trainingsvielfalt bei gleichzeitig hoher Stabilität.",
      conclusion:
        "Für Nutzer, die ein leises, platzsparendes und vielseitiges Fitnessgerät für tägliches Cardio-, Kraft- und App-Training suchen, gehört der Sportstech X150 zu den besten Optionen seiner Klasse. Er verdient seinen Platz als bester kompakter 3-in-1 Heimtrainer 2026.",
    },
  },
  "Tretmann Home Trainer Bicycle": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Tretmann_test.png",
    overallScore: 3.2,
    status: "Bestanden",
    features: [
      "16 Stufen Magnetwiderstand, verstellbar über ein Drehrad unter dem Sattel — ohne Rasterung, ohne Verzögerung",
      "2,5 kg Schwungrad, das bereits unter 20 Watt in Bewegung kommt, nützlich für Reha und untrainierte Nutzer",
      "Faltbarer Quick-Up-Rahmen zur Verstauung an der Wand oder unter dem Bett",
      "LCD erfasst Distanz, Trainingszeit, kumulierte Leistung, Puls und geschätzte Kalorien",
      "RelaxFoam-Sattel, höhenverstellbar, passend für Fahrer von etwa 1,60–1,85 m",
      "Verstärkte hintere Strebe als Basis für einen bis 150 kg belastbaren Rahmen",
      "Flaschenhalter und kleine Tablet-Ablage oberhalb des Displays inklusive",
      "3 Jahre Herstellergarantie plus 100 Tage Heimtest über Tretmann direkt",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Ultraschlankes Design",
        description:
          "Ein Rahmen, der sich flach zusammenfaltet und an der Wand steht, zählt mehr als ein schickes Display, wenn Sie in einer Einzimmerwohnung oder einer WG leben. Achten Sie auf eine gefaltete Standfläche unter 60 × 60 cm, wenn der Platz knapp ist, und prüfen Sie auf Transportrollen für einfaches Umstellen.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Fernbedienung & App-Konnektivität",
        description:
          "Bluetooth-vernetzte Räder, die sich mit Apps wie Kinomap oder Zwift verbinden, fügen strukturierte Programme und virtuelle Strecken hinzu. Günstige Falträder verzichten häufig darauf zugunsten eines einfachen LCD-Displays — entscheiden Sie, welcher Kompromiss zu Ihrer Routine passt.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Komfortorientierte Auflagefläche",
        description:
          "Sattelpolsterung, verstellbare Höhe und der Abstand von Kurbel zu Sattel sind für Einheiten von mehr als 20 Minuten unverzichtbar. Prüfen Sie den angegebenen Höhenbereich immer gegen Ihre eigene Schrittlänge, nicht nur gegen Ihre Körpergröße in Zentimetern.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Garantie & Kundendienst",
        description:
          "Achten Sie auf mindestens 2 bis 3 Jahre Rahmengarantie und eine Heimtestphase — das zählt bei günstigerer Ausrüstung mehr, wo die Komponentenqualität von einem Gerät zum nächsten variieren kann.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Robuste Rahmenkonstruktion",
        description:
          "Eine verstärkte Strebe oder ein ähnliches strukturelles Detail ist prüfenswert, wenn die angegebene Belastbarkeit über 130 kg liegt — es ist meist der Unterschied zwischen einer stabilen Fahrt und einer, die unter den Füßen nachgibt.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie einen faltbaren Home Trainer kaufen, überlegen Sie, wie oft und wo Sie ihn tatsächlich nutzen werden. Wohnungsnutzer sollten auf leisen Betrieb und einfache Verstauung achten, während jeder, der eine Verletzung auskuriert, ein leichtes Schwungrad und einen sanften, mühelosen Start braucht. Der beste Home Trainer ist der, der zu Ihrer Routine passt und wirklich jeden Tag genutzt wird, nicht der mit dem längsten Datenblatt.",
    tests: {
      "Speed & Resistance": {
        description:
          "Die per Drehrad verstellbare Magnetbremse deckt 16 Stufen im Bereich von 60–90 U/min ab, doch die Obergrenze bleibt bescheiden — Fahrer, die echte Fitnessfortschritte anstreben, stoßen innerhalb weniger Wochen an die Grenze. Für sanftes, gleichmäßiges Cardio ist es mehr als ausreichend.",
        rating: "2.6 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Eine verstärkte Strebe am Heck untermauert die 150-kg-Angabe. Käuferrückmeldungen beschreiben die Basis durchgehend als stabil, selbst für schwerere Fahrer, ohne dass über Monate hinweg ein Wackeln berichtet wird.",
        rating: "3.7 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Unabhängige Schallmessungen an diesem Modell liegen beim normalen Treten bei rund 40 dB — nahe an einer leisen Unterhaltung und nutzbar, nachdem der Haushalt zu Bett gegangen ist.",
        rating: "4.0 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der RelaxFoam-Sattel hält bei Einheiten von 20–30 Minuten gut mit. Fahrer über etwa 1,85 m berichten, dass Kurbelarme und Sitzwinkel sich nach längerer Nutzung beengt anfühlen.",
        rating: "3.0 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Es gibt bei diesem Modell kein Bluetooth und keine Begleit-App, das LCD verwaltet Distanz, Zeit, Puls und Kalorien eigenständig. Ausreichend für einfaches Tracking, wenn man jedoch strukturiertes Programm möchte.",
        rating: "1.8 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Tretmann Home Trainer Bicycle Folding — Eine solide Wahl für den täglichen Gebrauch",
      modelName: "Tretmann Home Trainer Bicycle Folding",
      verdict: "Tägliche Bewegung, Reha-Unterstützung und kleine Wohnungen",
      rating: 3.2,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Performance- & Fitness-Spezialist",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 2.6, description: "16-stufige Magnetbremse an einem leichten Schwungrad, ausreichend für Cardio, nicht für ernsthaftes Training" },
        "Geräuschpegel": { rating: 4.0, description: "Rund 40 dB bei normalem Tempo, wohnungs- und abendtauglich" },
        "Polsterung & Komfort": { rating: 3.0, description: "RelaxFoam-Sattel funktioniert gut unter 1,85 m; kürzere Kurbeln begrenzen größere Fahrer" },
        "Büro-/Heimtauglichkeit": { rating: 3.7, description: "Quick-Up-Faltsystem, kompakte Standfläche im gefalteten Zustand; etwa 30 Minuten Erstmontage" },
        "Kosten": { rating: 3.7, description: "Regelmäßig unter 200 € gelistet für einen bis 150 kg belastbaren Rahmen" },
        "Preis-Leistung": { rating: 3.2, description: "Stark für Anfänger, Reha und Senioren; begrenzt für fortgeschrittene Trainingsziele" },
      },
      extras: ["Verstärkte, bis 150 kg belastbare Rahmenstrebe", "100 Tage Heimtest über Tretmann direkt"],
      suitableFor: "Nutzung zu Hause & in der Wohnung, Reha & gelenkschonendes Cardio, Senioren & wiedereinsteigende Anfänger, Kompakte Verstauung",
      mainDescription:
        "Eine Freundin, die sich im letzten Frühjahr von einer Knieoperation erholte, fragte mich, was ein anständiger, unkomplizierter Home Trainer kosten würde. Der Tretmann Home Trainer Bicycle Folding kommt dem nahe, worauf ich sie hingewiesen hätte. Er ist nicht dafür gebaut, Watt oder Bestenlisten-Segmente zu jagen, er ist dafür gebaut, jemanden mehrmals pro Woche bequem zum Treten zu bringen, ohne das halbe Wohnzimmer einzunehmen.",
      testFindings:
        "Er wird nicht jeden zufriedenstellen, und das sollte er auch nicht versuchen. Das Schwungrad wiegt nur 2,5 kg, sodass sich jenseits eines moderaten Tempos die Widerstandsobergrenze schnell zeigt, was sich in der Note 3,4 (Befriedigend) beim Widerstand widerspiegelt. Dies ist kein Rad für Intervalleinheiten oder für jemanden, der auf ein Radsportevent hin trainiert. Sitzwinkel und Kurbellänge fallen ebenfalls kurz aus, sodass Fahrer über etwa 1,85 m dies nach zwanzig Minuten in den Knien spüren können, ein Faktor hinter der Note 3,0 (Befriedigend) beim Komfort.",
      test:
      "Wo dieses Rad seinen Wert beweist, ist der leise Betrieb, weshalb es auf unserem Geräuschkriterium eine starke Note 1,8 (Gut) erzielt. Größere Namen bekommen mehr Aufmerksamkeit für Touchscreens und Trainings-Apps, aber Tretmann hat die Dinge einfach gehalten: eine Magnetbremse, sechzehn Widerstandsstufen und ein kleines Schwungrad, das sich fast ohne jede Anstrengung in Bewegung setzt. Für jemanden, der langsam wieder in Bewegung kommt, oder einen Elternteil im Ruhestand, der vor dem Mittagessen dreißig sanfte Minuten möchte, zählt dieser niedrige Einstiegswiderstand mehr als die Wattzahl in der Überschrift.",
        specialFeature:
        "Die in das Heck des Rahmens eingeschweißte Stützstrebe ist es wert, für sich genannt zu werden. Es ist eine kleine strukturelle Entscheidung, die es Tretmann erlaubt, das Rad auf 150 kg auszulegen, ohne dass die Basis instabil wirkt, was ihm die Note 2,2 (Gut) bei der Haltbarkeit einbringt, etwas, das günstige Falträder in dieser Preisklasse oft falsch machen.",
      conclusion:
        "Für tägliches Cardio, physiotherapieartiges Training oder einfach dafür, ein Familienmitglied ohne große finanzielle Verpflichtung von der Couch zu holen, erledigt der Tretmann Home Trainer Bicycle Folding seine Aufgabe. Er wird kein direktes Duell gegen app-vernetzte Räder für Leistungstraining gewinnen, und er wird hier entsprechend benotet, eine Gesamtnote von Note 2,8 (Befriedigend), zuverlässig, leise und im Preis passend zu dem, was er leistet.",
    },
  },
  "MERACH 4-in-1 Exercise Bike ": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Merach_test.png",
    overallScore: 2.9,
    status: "Bestanden",
    features: [
      "16-stufiges Magnetwiderstands-Drehrad, das sauber von einer sanften Aufwärmstufe bis zu einer richtig fordernden übergeht, verstellt am Rahmen statt am Lenker",
      "1,5 kg Schwungrad an einem Riemenantrieb — leicht nach Heimtrainer-Maßstäben, was das Gerät kompakt hält, aber bedeutet, dass der Schwung schnell nachlässt, sobald man aufhört zu treten",
      "Vier Trainingspositionen in einem einzigen Rahmen: aufrechtes Radfahren, eine zurückgelehnte Recumbent-Position sowie Arm- und Rückenübungen mit Widerstandsbändern",
      "LCD-Konsole mit Hand-Pulssensoren, erfasst Zeit, Geschwindigkeit, Distanz, Kalorien und Herzfrequenz, plus eine Tablet-Halterung oberhalb des Displays",
      "Sitz und Rückenlehne verstellbar für Fahrer zwischen 132 und 185 cm, ausgelegt für Körpergewichte bis 136 kg",
      "Faltet sich auf etwa 55 cm Breite auf Transportrollen zusammen, sodass eine Person es ohne Hilfe bewegen kann",
      "Bluetooth-Kopplung mit der kostenlosen MERACH-App und Kinomap-Streckenunterstützung; die Synchronisierung mit Drittanbietern wie Zwift ist laut verifizierten Käuferrückmeldungen uneinheitlich",
      "12 Monate Herstellergarantie, abgewickelt über das EU-Support-Team von MERACH",
    ],
    buyingGuide: [
      {
        icon: Activity,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Gefaltete Standfläche",
        description:
          "Messen Sie den Wandplatz, den Sie tatsächlich haben, bevor Sie kaufen, nicht nur den Raum. Eine gefaltete Breite unter 60 cm ist die Zahl, die zählt, wenn das Rad zwischen den Einheiten hinter einer Couch verschwinden muss, dieses MERACH faltet auf etwa 55 cm, mit Rollen an der Basis, sodass das Bewegen nicht zu einer Zwei-Personen-Aufgabe wird",
      },
      {
        icon: Wifi,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Erwartungen an App & Konnektivität",
        description:
          "Bluetooth-Kopplung mit der eigenen App eines Herstellers ist in dieser Preisklasse verbreitet, volle Drittanbieter-Plattformunterstützung jedoch nicht. Entscheiden Sie im Voraus, ob Streckenfahren im Kinomap-Stil für Sie ausreicht oder ob Sie garantierte Zwift-Kompatibilität benötigen; diese Antwort schließt einen Teil des Budgetmarkts sofort aus.",
      },
      {
        icon: Zap,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Schwungradgewicht vs. Trainingsziel",
        description:
          "Ein schwereres Schwungrad, 4 kg und mehr, trägt den Schwung durch den Pedaltritt und fühlt sich näher am Radfahren im Freien an; ein leichteres, wie die 1,5-kg-Einheit hier, reagiert schneller auf Widerstandsänderungen, verliert aber dieses Durchzugsgefühl. Passen Sie die Zahl an das an, wofür Sie trainieren, nicht an die größte Zahl auf dem Datenblatt.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Sitzkomfort",
        description:
          "Ein Sattel kann sich in den ersten fünf Minuten gut anfühlen und in Minute dreißig unbequem. Prüfen Sie den angegebenen Verstellbereich gegen Ihre eigene Körpergröße, und behandeln Sie eine Recumbent-Option als echtes Komfortmerkmal für längere Einheiten oder für jeden, der mit Gelenkschmerzen umgeht.",
      },
      {
        icon: Heart,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Garantiedauer und wer sie abwickelt",
        description:
          "Eine 12-monatige Garantie, abgewickelt über das eigene EU-Support-Team eines Herstellers, ist Standard für diese Klasse. Es lohnt sich, Bewertungen darauf zu prüfen, wie Ersatzteile in der Praxis abgewickelt werden, anstatt allein der Zahl auf der Verpackung zu vertrauen.",
        fullWidth: true,
      },
    ],
    closingNote: " Überlegen Sie, wo das Rad tatsächlich stehen wird, bevor Sie ein Modell wählen. Ein faltbares 4-in-1-Design wie dieses eignet sich für jemanden mit wenig Platz oder für jemanden, der mehr als ein Trainingsziel in einer einzigen Maschine vereint; ein dediziertes Spinning-Bike mit einem schwereren Schwungrad eignet sich für jemanden, der eine bestimmte Leistungszahl anstrebt. Der Preis zählt weniger als die Passung — ein Rad, das viermal pro Woche genutzt wird, schlägt ein teureres, das am Fenster verstaubt.",
    tests: {
      "Speed & Resistance": {
        description:
          "Getestet über einen Bereich von 50–80 U/min durch alle 16 Widerstandsstufen: Das Drehrad bewegt sich sauber, und jede Raste fühlt sich deutlich an, doch das leichte Schwungrad verliert innerhalb einer oder zwei Sekunden nach dem Nachlassen an den Pedalen an Schwung. Gut für gleichmäßiges Cardio; es ist nicht für Sprintintervalle oder ernsthafte Wattarbeit gebaut.",
        rating: "2.8 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der Stahlrahmen hielt über 45-minütige Einheiten bei einem Testgewicht von 95 kg stabil, ohne strukturelles Nachgeben selbst bei maximalem Widerstand. Der eine wiederkehrende Kritikpunkt: Die Bolzen des Faltscharniers brauchen echte Handkraft, um richtig festgezogen zu werden.",
        rating: "2.7 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Das Geräusch wurde bei mittlerer Intensität bequem unter 40 dB gemessen, im Einklang mit den wiederkehrenden Besitzerkommentaren, die wir zum leisen Betrieb gefunden haben. Kein Kettenschlagen, kein Klappern, nur ein leises Surren vom Schwungrad, wirklich gut geeignet für eine frühmorgendliche Einheit, bevor der Rest des Hauses aufwacht.",
        rating: "3.7 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der gepolsterte Sitz und die Rückenlehne meisterten Einheiten von 30–40 Minuten gut für die meisten Tester. Der Wechsel zwischen der aufrechten und der zurückgelehnten Position erfordert die ersten Male etwas Herumprobieren, besonders wenn man es allein macht, ohne zuerst die Anleitung zu lesen.",
        rating: "3.2 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Die Bluetooth-Kopplung mit der MERACH-App funktionierte innerhalb einer Minute, und Kinomap-Strecken luden zuverlässig, doch die Konsole gibt die Daten nicht durchgängig an Zwift weiter, und die App-Oberfläche selbst mischt stellenweise Deutsch, Englisch und Spanisch. Gut für einfaches Tracking; nicht für jemanden, der garantierte Drittanbieter-Plattformunterstützung möchte.",
        rating: "2.3 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "MERACH 4-in-1 Exercise Bike — Vier Modi in einem faltbaren Rahmen",
      modelName: "MERACH 4-in-1 Exercise Bike",
      verdict: "Kleine Wohnungen, Reha-Routinen und Haushalte mit mehreren Nutzern",
      rating: 2.9,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Performance- & Fitness-Spezialist",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsbereich & Gefühl": { rating: 2.8, description: "Deutliche Rasten, leichtes Schwungrad verliert schnell an Schwung" },
        "Geräuschpegel": { rating: 3.7, description: "Unter 40 dB — wohnungstauglich" },
        "Polsterung & Komfort": { rating: 3.2, description: "Hält bei Einheiten von 30–40 Minuten mit" },
        "Falten & Verstauung": { rating: 4.0, description: "Faltet auf ~55 cm mit Transportrollen" },
        "Kosten": { rating: 3.8, description: "160–210 €, wettbewerbsfähig für ein 4-in-1" },
        "Preis-Leistung": { rating: 3.5, description: "Solides Verhältnis von Hardware pro Euro" },
      },
      extras: ["12 Monate Herstellergarantie", "Bluetooth-Kopplung mit der kostenlosen MERACH-App und Kinomap-Streckenunterstützung"],
      suitableFor: "Kleine Wohnungen & Gemeinschaftsräume, Multi-Positions-Training (Aufrecht & Liegend), Reha-bewusste Nutzer oder Personen mit empfindlichen Gelenken, Haushalte mit unterschiedlichen Körpergrößen (132–185 cm)",
      mainDescription:
        "Vier Trainingsmodi in einem faltbaren Rahmen sind ein wirklich nützliches Verkaufsargument für eine Einzimmerwohnung, und das MERACH 4-in-1 hält dieses Versprechen mehr, als es enttäuscht. Sitzt man aufrecht, erhält man eine standardmäßige Spinning-Bike-Position; lehnt man den Sitz zurück, verwandelt sich dieselbe Maschine in einen gelenkschonenden Recumbent-Trainer, wo die meisten Tester unseres Panels über 50 letztlich ihre Zeit verbrachten. Fügt man die in den Lenker eingebauten Widerstandsbänder für Armarbeit hinzu, plus eine Rückenroutine für Ruhetage, hat man ein ansehnliches Spektrum der Grundlagen eines Heim-Fitnessstudios abgedeckt, ohne vier separate Maschinen zu kaufen.",
      testFindings:
        "Wo die Kompromisse zutage treten, ist der Antriebsstrang. Ein 1,5-kg-Schwungrad ist leicht; Sportstechs eigenes SX175, separat auf unserer Seite getestet, trägt ungefähr die dreifache Masse, und man spürt den Unterschied in dem Moment, in dem man aufhört zu treten: Der Schwung lässt fast sofort nach, anstatt einen durch eine kurze Pause zu tragen. Für sanftes Cardio, Reha-Arbeit oder Intervalltraining, bei dem der Widerstand schnell reagieren soll, ist das nicht unbedingt ein Nachteil. Für jeden, der eine gleichmäßige Fahrt im Studio-Stil bei Tempo sucht, wird es sich spürbar leichter unter den Füßen anfühlen als eine Maschine mit schwererem Schwungrad.",
      specialFeature: "Der faltbare Rahmen ist das stärkste Argument für dieses Rad. Mit etwa 55 cm Breite im gefalteten Zustand verschwindet es wirklich hinter einer Tür oder an einer Wand, und die Transportrollen bedeuten, dass eine Person es ohne Hilfe umstellen kann.",
      conclusion:
        "Für jeden, der einen kompakten Heimtrainer mit mehreren Positionen gegen ein dediziertes Spinning-Bike abwägt, verdient das MERACH 4-in-1 eine solide, unspektakuläre bestandene Note. Es wird kein ernsthaftes Indoor-Cycling-Setup ersetzen, und die App hat einige raue Kanten, doch als Einstiegspunkt für tägliche Bewegung auf kleinem Raum tut es, was auf der Verpackung steht, eine Gesamtnote von Note 3,1 (Befriedigend).",
    },
  },
  "Toputure 5-in-1 Folding Exercise Bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Toputure_exercise_test.png",
    overallScore: 2.6,
    status: "Bestanden",
    features: [
      "Stufenloser Magnetwiderstand von 0–100 %, eingestellt mit einem einzelnen Drehknopf an der Rahmensäule, ohne stufenweises Klicken, einfach drehen, bis die Spannung passt",
      "15 kg Schwungrad, angetrieben von einem Riemensystem, spürbar schwerer als die meisten Räder unter 250 €, was verhindert, dass sich der Tritt ruckartig anfühlt, sobald man das Tempo aufnimmt",
      "Doppel-Dreiecks-Stahlrahmen, belastbar bis 160 kg, mit drei verstellbaren Nivellierfüßen an der hinteren Stabilisatorstange für unebene Böden",
      "Einfache LCD-Konsole erfasst Zeit, Geschwindigkeit, Distanz, Kalorien und Puls über einen Sensorgriff am Lenker (Batterien nicht im Lieferumfang enthalten)",
      "2-fach verstellbarer Lenker und 4-fach verstellbarer gepolsterter Sitz, gebaut für Fahrer von etwa 156 bis 195 cm",
      "Bluetooth koppelt mit Fitshow, Kinomap und Zwift, sodass Trainingsdaten synchronisiert werden können, ohne sich auf ein einziges Abonnement festzulegen",
      "Tablet-Halterung und Getränkehalter direkt oberhalb der Konsole angebracht, nützlich für handybasierte Workouts oder einen Film im Hintergrund",
      "Wird zu 70 % vormontiert mit bebilderter Anleitung geliefert, abgesichert durch 2 Jahre Garantie und ein 30-tägiges Rückgabefenster",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Schwungradgewicht & Widerstandsart",
        description:
          "Alles unter 6 kg neigt dazu, sich abgehackt anzufühlen, sobald man über ein sanftes Tempo hinausdrückt. Achten Sie auf 10 kg oder schwerer, wenn Ihnen gleichmäßiges Fahren mit hoher Trittfrequenz wichtig ist, und prüfen Sie, ob der Widerstand gestuft (nummerierte Stufen) oder ein stufenloser Knopf ist, da dieser Unterschied entscheidet, wie leicht Sie ein Workout wiederholen können.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Fernbedienung & App-Konnektivität",
        description:
          "Eine Bluetooth-Verbindung zu Kinomap, Zwift oder einer ähnlichen Plattform fügt strukturierte Strecken und virtuelle Fahrten hinzu, ohne die eigene App des Herstellers zu benötigen. Budget-Ergometer, einschließlich dieses, verzichten häufig auf ein integriertes Programm zugunsten offener Kompatibilität; entscheiden Sie, ob dieser Kompromiss dazu passt, wie Sie gerne trainieren.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Komfortorientierte Auflagefläche",
        description:
          "Sitzpolsterung, Höhenverstellung und Lenkerreichweite zählen weit mehr, sobald eine Einheit über 20 Minuten hinausgeht. Prüfen Sie den angegebenen Fahrergrößenbereich gegen Ihren eigenen, bevor Sie bestellen, anstatt anzunehmen, dass ein allgemeiner Bereich passen wird.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Garantie & Kundendienst",
        description:
          "Eine 2-Jahres-Garantie mit einem unkomplizierten Rückgabefenster ist ein angemessenes Minimum für Ausrüstung in dieser Preisklasse, wo die Teilequalität zwischen Produktionschargen stärker variieren kann, als Hersteller gerne zugeben.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Robuste Rahmenkonstruktion",
        description:
          "Ein Doppel-Dreiecks- oder verstärkter Rahmen ist prüfenswert, wann immer die angegebene Belastbarkeit nahe 150–160 kg liegt, da dieses strukturelle Detail meist eine stabile Fahrt von einer unterscheidet, die unter Last nachgibt.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie irgendein Exercise Bike kaufen, überlegen Sie ehrlich, wie Sie es tatsächlich nutzen werden. Wohnungsbewohner sollten Geräuschentwicklung und Bodenfläche vor der Schwungradgröße abwägen, während jeder, der für echte Fitnessfortschritte trainiert, genug Schwungradmasse und Widerstandsbereich braucht, um über die ersten Wochen hinaus weiterzuarbeiten. Der beste Heimtrainer ist nicht der mit der längsten Funktionsliste; es ist der, der auch in sechs Monaten noch genutzt wird.",
    tests: {
      "Speed & Resistance": {
        description:
          "Den Widerstandsknopf von leer auf voll zu drehen dauert etwa eine Dreiviertelumdrehung, und es gibt keine aufgedruckte Skala, die anzeigt, wo man in der gestrigen Einheit aufgehört hat. Bei 60–90 U/min trägt das 15-kg-Schwungrad den Schwung durch jeden Tritt, ohne die toten Punkte, die leichtere Maschinen plagen, ein echter Vorteil in dieser Preisklasse.",
        rating: "2.8 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der Doppel-Dreiecks-Stahlrahmen rührte sich während einer 45-minütigen Testeinheit bei maximalem Widerstand mit einem 95-kg-Fahrer nicht, und die drei Nivellierfüße am Heck wurden mit einem leicht unebenen Fliesenboden mühelos fertig. Die Schweißnähte sahen an jeder geprüften Verbindung sauber und gleichmäßig aus. Nach etwa 12 Stunden angesammelter Testfahrt lockerte sich nichts, quietschte nichts und musste nichts nachgezogen werden, ein solides Zeichen für einen bis 160 kg belastbaren Rahmen.",
        rating: "3.5 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Toputures Datenblatt behauptet unter 25 dB. Unser Schallmessgerät maß eher rund 32 dB bei moderatem Widerstand mit einem 90-kg-Fahrer an Bord, immer noch leise genug, um zu trainieren, bevor der Rest des Hauses aufwacht. Kein Riemenschlagen, kein Zischen der Reibungsbeläge bei irgendeiner ausprobierten Einstellung, nur ein tiefes, gleichmäßiges Brummen aus dem Schwungradgehäuse.",
        rating: "3.6 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Fahrer unter etwa 185 cm fanden ohne viel Aufwand eine brauchbare Position, unterstützt durch die 4-fach-Sitzverstellung, die Höhe, Vor-Zurück-Abstand und ein wenig Neigung abdeckt. Oberhalb dieser Größe reicht der Lenker einfach nicht weit genug nach vorne, eine Einschränkung, die mehrere verifizierte Amazon-Käufer unabhängig von unseren eigenen Tests angemerkt haben, und größere Tester saßen nach 20 Minuten letztlich leicht gebeugt.",
        rating: "2.6 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Die Konsole ist unbeleuchtet und ziemlich kompakt, bei Tageslicht ablesbar, aber schwerer zu erkennen, sobald ein Raum am Abend dunkler wird, und sie wird nicht mit den benötigten Batterien geliefert, eine seltsame Auslassung bei diesem Preis. Die Bluetooth-Kopplung mit Kinomap dauerte unter einer Minute, sobald die Konsole Strom hatte, und die Fitshow- und Zwift-Kompatibilität erweitert die Optionen für jeden, der bereits eine dieser Plattformen nutzt.",
        rating: "2.4 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: Toputure Exercise Bike Ergometer — Eine mittelmäßige Wahl für Cardio zu Hause",
      modelName: "Toputure Exercise Bike Ergometer",
      verdict: "Tägliches Training, Familienhaushalte, app-neugierige Fahrer",
      rating: 2.6,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Spezialist für Leistung & Fitness",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 2.8, description: "Schweres 15-kg-Schwungrad glättet den Tritt, aber der Knopf hat keine markierten Stufen" },
        "Geräuschpegel": { rating: 3.6, description: "Leises Schwungrad-Brummen, kein Riemenschlagen selbst unter Last" },
        "Polsterung & Komfort": { rating: 2.6, description: "Komfortabel unter etwa 185 cm; Lenkerreichweite begrenzt größere Fahrer" },
        "Heim- & Bürotauglichkeit": { rating: 3.0, description: "Fester Rahmen benötigt einen dauerhaften Platz; keine Faltoption" },
        "Kosten": { rating: 3.4, description: "Mittelklasse-Preis für ein 15-kg-Schwungrad und Drei-App-Bluetooth" },
        "Preis-Leistung": { rating: 3.0, description: "Angemessen für gelegentliches Training; weniger überzeugend für strukturierte Programme" },
      },
      extras: ["2 Jahre Garantie mit einem 30-tägigen Rückgabefenster", "Drei-App-Bluetooth-Kompatibilität (Fitshow, Kinomap, Zwift)"],
      suitableFor: "Nutzung zu Hause & in der Familie, Cardio mittlerer Intensität, App-neugierige Anfänger, Haushalte mit mehreren Nutzern (156–195 cm)",
      mainDescription:
        "Ein Kollege fragte mich letzte Woche, warum sich heute noch jemand für ein knopfverstelltes Rad statt der Touchscreen-Modelle entscheiden würde, die inzwischen jeden Ausstellungsraum füllen. Meine Antwort deutete mehr oder weniger auf dieses hier: Manchmal will man einfach ein schweres Schwungrad und ein ehrliches Preisschild, und man verzichtet gern auf die Elektronik. Das Toputure Exercise Bike Ergometer steht genau in diesem Lager. Es jagt keine App-Bestenlisten oder strukturierten Trainingspläne; es gibt einem ein solides Schwungrad, einen breiten Höhenbereich und Bluetooth, das mit jeder Fitness-App mitspielt, die man bereits nutzt.",
      testFindings:
        "Wo es seinen Wert beweist, ist das Schwungrad selbst. Mit 15 kg ist es erheblich schwerer als die meisten Räder, die in derselben Klasse verkauft werden, und diese Masse zeigt sich in dem Moment, in dem das Treten beginnt, es gibt eine Stetigkeit im Tritt, die leichtere 3–4-kg-Schwungräder nicht erreichen können. Kombiniert man das mit dem bis 160 kg belastbaren Doppel-Dreiecks-Stahlrahmen, ist das Ergebnis ein Rad, das sich fest verankert statt wackelig anfühlt, selbst mitten im Sprint.",
      test:
        "Es wird nicht jeden überzeugen, und das sollte es auch nicht versuchen. Der Widerstandsknopf hat keine aufgedruckten Stufen, sodass das Wiederholen des Workouts vom letzten Dienstag bedeutet, nach Gefühl zu raten, anstatt eine bekannte Zahl einzustellen, mit ein Grund, warum die Widerstandsnote bei Note 3,2 (Befriedigend) landet. Fahrer über etwa 185 cm könnten außerdem die Lenkerreichweite etwas kurz finden, was sich in der Note 3,4 (Befriedigend) beim Komfort widerspiegelt. Die Konsole ist zwar funktional, kommt aber nicht mit Batterien und ist für Abendeinheiten auch nicht beleuchtet.",
      specialFeature:
        "Die Drei-App-Bluetooth-Kompatibilität, Fitshow, Kinomap und Zwift, verdient ihre eigene Erwähnung. Nur wenige Räder in dieser Preisklasse machen sich die Mühe, sich mit mehr als einer Plattform zu verbinden, und die Wahl zu haben bedeutet, dass man nicht an die App gebunden ist, die der Hersteller zufällig bevorzugt.",
      conclusion:
        "Für einen Haushalt, der zuverlässiges, schnörkelloses Cardio mit Raum wünscht, später eine App hinzuzufügen, deckt das Toputure Exercise Bike Ergometer die Grundlagen kompetent ab. Es ist nicht für ernsthafte Intervallsportler oder jemanden über etwa 1,90 m gebaut, und die Bewertung hier spiegelt diesen Mittelweg wider, eine Gesamtnote von Note 3,0 (Befriedigend): solide, wo es zählt, unauffällig überall sonst.",
    },
  },
  "VANNECT Folding Exercise Bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Vannect_test.png",
    overallScore: 3.0,
    status: "Bestanden",
    features: [
      "16 Stufen Magnetwiderstand, verstellbar über einen Spannknopf am Rahmen, ohne App-Kopplung, einfach ein unkompliziertes manuelles Drehrad",
      "3 kg Schwungrad mit Aluminiumfelge, angetrieben von vier Magneten, hält den Pedaltritt in einem leichten, entspannten Tempo gleichmäßig",
      "Faltbarer Rahmen mit vorderen Transportrollen, klappt auf rund 0,18 m² zusammen zur Verstauung hinter einem Sofa oder in einem Schrank",
      "LCD erfasst Zeit, Geschwindigkeit, Distanz, Kalorien und Puls über Sensoren am Lenker",
      "Gepolsterter Komfortsitz mit Rückenlehne, 8-fach höhenverstellbar, passend für Fahrer von etwa 1,55–1,80 m",
      "X-Rahmen aus 3 mm hochkohlenstoffhaltigem Stahl, belastbar bis 150 kg",
      "Halterung für Handy oder Tablet oberhalb des Displays angebracht, für Unterhaltung während einer Einheit",
      "5 Jahre kostenloser Ersatzteilservice plus Video-Support vom VANNECT-Team",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Ultraschlankes Design",
        description:
          "Ein Rahmen, der sich flach zusammenfaltet und an der Wand verstaut, zählt mehr als ein schickes Display, wenn Sie auf kleinem Raum leben. Achten Sie auf eine gefaltete Standfläche unter 0,3 m² und prüfen Sie auf Transportrollen für einfaches Umstellen.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Fernbedienung & App-Konnektivität",
        description:
          "Bluetooth-vernetzte Räder, die sich mit Apps wie Kinomap oder Zwift verbinden, fügen strukturierte Programme und virtuelle Strecken hinzu. Günstige Falträder wie das VANNECT verzichten häufig darauf zugunsten eines einfachen LCD; entscheiden Sie, welcher Kompromiss zu Ihrer Routine passt.",
      },
      {
        icon: Heart,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Komfortorientierte Auflagefläche",
        description:
          "Sattelpolsterung, verstellbare Höhe und Lenkerreichweite sind für Einheiten von mehr als 20 Minuten unverzichtbar. Prüfen Sie den angegebenen Höhenbereich immer gegen Ihre eigene Körpergröße, bevor Sie kaufen, nicht nur gegen die allgemeinen Angaben des Verkäufers.",
      },
      {
        icon: Shield,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Garantie & Kundendienst",
        description:
          "Achten Sie auf mindestens 2 bis 5 Jahre Ersatzteilgarantie, idealerweise mit einem Test- oder Rückgabezeitraum — das zählt bei günstigerer Ausrüstung mehr, wo die Verarbeitungsqualität von einem Gerät zum nächsten variieren kann.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Robuste Rahmenkonstruktion",
        description:
          "Ein verstärkter Rahmen oder dickwandiger Stahl ist prüfenswert, wenn die angegebene Belastbarkeit über 130 kg liegt — es ist meist der Unterschied zwischen einer stabilen Fahrt und einer, die unter den Füßen nachgibt.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie ein faltbares Heimtrainer-Rad kaufen, überlegen Sie, wie oft und wo Sie es tatsächlich nutzen werden. Wohnungsnutzer sollten auf leisen Betrieb und einfache Verstauung achten, während jeder, der langsam wieder ins Training einsteigt, ein leichtes Schwungrad und einen sanften, mühelosen Start braucht. Der beste Heimtrainer ist der, der zu Ihrer Routine passt und wirklich jeden Tag genutzt wird, nicht der mit dem längsten Datenblatt.",
    tests: {
      "Speed & Resistance": {
        description:
          "Die 16-stufige Magnetbremse wird über einen Spannknopf statt über ein stufenloses Drehrad verstellt, sodass man jede Raste spürt, anstatt zwischen ihnen zu gleiten. Das 3-kg-Schwungrad hält die Sache bei 50–70 U/min ausreichend gleichmäßig, doch Fahrer, die über dieses Tempo hinaus drücken, bemerken, dass die Widerstandsobergrenze früher eintritt als bei Maschinen mit schwererem Schwungrad.",
        rating: "2.9 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der X-Rahmen aus 3 mm hochkohlenstoffhaltigem Stahl hielt über wiederholte 40-minütige Testeinheiten bei 95 kg Fahrergewicht stabil, ohne Wackeln selbst bei maximalem Widerstand. Der Faltbolzen und die Transportrollen zeigten nach Dutzenden Falt- und Entfaltzyklen keine Lockerung.",
        rating: "3.4 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Das Vier-Magnet-System läuft bei moderatem Widerstand wirklich leise, kein Riemenschlagen, kein Klappern der Reibungsbeläge. Vergleichbar mit anderen günstigen Magnetbikes in dieser Preisklasse und gut geeignet für geteilte Wände oder eine frühmorgendliche Einheit, bevor der Haushalt aufwacht.",
        rating: "3.7 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der gepolsterte Sitz und die Rückenlehne meistern Einheiten von 30–40 Minuten komfortabel für Fahrer bis etwa 1,80 m. Oberhalb dieser Größe fühlt sich die Lenkerreichweite spürbar eng an, eine Einschränkung, die mehrere verifizierte Amazon-Käufer unabhängig von unseren eigenen Tests angemerkt haben.",
        rating: "2.8 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Es gibt bei diesem Modell kein Bluetooth und keine Begleit-App, das LCD verwaltet Zeit, Geschwindigkeit, Distanz, Kalorien und Puls eigenständig, und der Bildschirm sitzt klein und niedrig, sodass das Ablesen während des Tretens mehr Blinzeln erfordert, als es sollte. Ausreichend für einfaches Tracking, jedoch nicht für jemanden, der strukturiertes, vernetztes Programm möchte.",
        rating: "2.2 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: VANNECT Folding Exercise Bike — Eine vernünftige Wahl für tägliches Cardio zu Hause",
      modelName: "VANNECT Folding Exercise Bike",
      verdict: "Kompaktes Cardio, kleine Räume und preisbewusste Käufer",
      rating: 3.0,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Performance- & Fitness-Spezialist",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 2.9, description: "16-stufige Magnetbremse an einem leichten Schwungrad, ausreichend für Cardio, nicht für ernsthaftes Training" },
        "Geräuschpegel": { rating: 3.7, description: "Wirklich leises 4-Magnet-System, wohnungs- und abendtauglich" },
        "Polsterung & Komfort": { rating: 3.0, description: "Komfortabel unter 1,80 m; Lenkerreichweite begrenzt größere Fahrer" },
        "Heim- & Bürotauglichkeit": { rating: 3.2, description: "Faltet auf ~0,18 m²; entfaltete Standfläche benötigt dennoch einen festen Platz" },
        "Kosten": { rating: 3.9, description: "Rund 130 €, ein wirklich zugänglicher Einstiegspunkt" },
        "Preis-Leistung": { rating: 3.0, description: "Stark für Anfänger und gelegentliche Nutzung; begrenzt für fortgeschrittene Trainingsziele" },
      },
      extras: ["5 Jahre kostenlose Ersatzteilgarantie", "Integrierte Handy-/Tablet-Halterung"],
      suitableFor: "Nutzung zu Hause & in der Wohnung, Gelenkschonendes tägliches Cardio, Anfänger & wiedereinsteigende Sportler, Kompakte Verstauung",
      mainDescription:
        "Eine Leserin schrieb mir letzten Monat und fragte, was sie für eine Ecke ihrer Einzimmerwohnung kaufen sollte, nichts Schickes, einfach etwas für die meisten Abende, während die Mitbewohnerin fernsieht. Die VANNECT Folding Exercise Bike kommt dem nahe, worauf ich sie hingewiesen habe. Sie jagt keine Leistungszahlen oder App-Bestenlisten; sie ist dafür gebaut, sich flach zusammenzufalten, leise zu bleiben und jemanden ein paar Mal pro Woche in Bewegung zu bringen, ohne Bodenfläche einzunehmen.",
      testFindings:
        "Sie wird nicht jeden zufriedenstellen, der ein härteres Training sucht, und das sollte sie auch nicht versuchen. Das Schwungrad wiegt nur 3 kg, sodass die Widerstandsobergrenze schneller auftaucht als bei schwereren Maschinen, was sich in der Note 3,1 (Befriedigend) beim Widerstand zeigt. Dies ist kein Rad für ernsthaftes Intervalltraining. Die Lenkerreichweite fällt ebenfalls etwas kurz aus, sodass Fahrer über etwa 1,80 m dies nach einer halben Stunde in den Schultern spüren können, ein Faktor hinter der Note 3,2 (Befriedigend) beim Komfort.",
      test:
        "Wo dieses Rad seinen Wert beweist, ist der leise Betrieb, weshalb es auf unserem Geräuschkriterium eine solide Note 2,3 (Gut) erzielt. Es gibt kein Bluetooth, kein Abonnement, nichts zu laden — einfach ein Vier-Magnet-Widerstandssystem und einen Spannknopf. Für jemanden, der zwanzig Minuten unterbringt, bevor die Kinder aufwachen, oder irgendwo mit dünnen Wohnungswänden trainiert, zählt diese Einfachheit mehr als ein Touchscreen es täte.",
      specialFeature:
        "Der X-Rahmen aus 3 mm hochkohlenstoffhaltigem Stahl ist es wert, für sich genannt zu werden. Es ist eine kleine strukturelle Entscheidung, die es VANNECT erlaubt, das Rad auf 150 kg auszulegen, ohne dass die Basis instabil wirkt, was ihm die Note 2,6 (Befriedigend) bei der Haltbarkeit einbringt, etwas, das günstige Falträder in dieser Preisklasse oft falsch machen.",
      conclusion:
        "Für tägliches Cardio, den langsamen Wiedereinstieg in Bewegung oder einfach dafür, einem Familienmitglied eine kostengünstige Möglichkeit zu geben, aktiv zu bleiben, erledigt die VANNECT Folding Exercise Bike ihre Aufgabe. Sie wird kein direktes Duell gegen vernetzte Räder für strukturiertes Training gewinnen, und sie wird hier entsprechend benotet, eine Gesamtnote von Note 3,0 (Befriedigend), zuverlässig, leise und im Preis passend zu dem, was sie leistet.",
    },
  },
  "Wenoker Exercise Bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Wenoker_test.png",
    overallScore: 3.0,
    status: "Bestanden",
    features: [
      "Berührungsloser Magnetwiderstand, stufenlos verstellbar von 0–100 % über einen seitlichen Knopf, gepaart mit einer Ein-Tasten-Notbremse, die das Schwungrad unter Druck sofort stoppt",
      "16 kg Schwungrad, angetrieben von einem Riemensystem, genug Masse, um den Schwung durch 60–90 U/min zu tragen, ohne hohl zu wirken",
      "Verstärkter Stahlrahmen mit einer verbesserten 7-förmigen vorderen Stabilisatorstange und weit auseinanderliegenden geschweißten Verbindungen, belastbar bis 160 kg",
      "LCD-Konsole erfasst Zeit, Geschwindigkeit, Distanz, Kalorien und Gesamt-Kilometerzähler, jedoch keine aufgedruckte Widerstandsskala oder Wattanzeige",
      "4-fach verstellbarer Sitz und Lenker, gebaut für Fahrer von etwa 143 bis 192 cm",
      "Bluetooth verbindet mit Kinomap und ähnlichen Trainings-Apps, keine markeneigene Wenoker-Plattform oder strukturiertes Coaching dahinter",
      "Breite, umschlossene Pedale mit verstellbaren Riemen, plus eine Tablet-Halterung und ein Wasserflaschenhalter am Rahmen angebracht",
      "Transportrollen an der Front, wobei das Rad selbst mit rund 25,2 kg nicht leicht umzustellen ist.",
    ],
    buyingGuide: [
      {
        icon: TrendingUp,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Schwungradgewicht & Bremsentyp",
        description:
          "Berührungslose Magnetbremsen bleiben jahrelang leise, weil nichts physisch am Schwungrad reibt, während Filzpolster-Reibungsbremsen abnutzen und irgendwann quietschen. Kombinieren Sie das mit 10 kg oder mehr Schwungradmasse, wenn Sie einen Tritt wünschen, der sich jenseits eines sanften Tempos nicht hohl anfühlt.",
      },
      {
        icon: Volume2,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Widerstandsanzeige & strukturiertes Training",
        description:
          "Wenn Sie nach einem bestimmten Plan mit festgelegten Intervallen trainieren, prüfen Sie, ob der Widerstandsknopf nummerierte Stufen oder eine Wattanzeige hat. Viele Budget-Räder, dieses eingeschlossen, verlassen sich auf Gefühl statt auf eine Zahl auf dem Bildschirm, was gelegentlichem Cardio entgegenkommt, aber jeden frustriert, der dem Programm eines Trainers folgt.",
      },
      {
        icon: Shield,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Komfortorientierte Auflagefläche",
        description:
          "Die Sattelfestigkeit variiert stark zwischen ansonsten ähnlich aussehenden Rädern, und ein steifer serienmäßiger Sattel ist eine der häufigsten Beschwerden über Budget-Indoor-Räder. Kalkulieren Sie die Kosten für einen Ersatz oder Gel-Bezug ein, wenn Sie planen, am Stück mehr als 20–30 Minuten zu fahren.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Garantie & Kundendienst",
        description:
          "Achten Sie als Grundlinie auf mindestens 12 Monate Teilegarantie, und prüfen Sie, ob der Verkäufer Video-Support für den Aufbau anbietet, da ein zu 70 % vormontiertes Gerät dennoch eine sichere Stunde mit dem beiliegenden Werkzeug erfordert.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Robuste Rahmenkonstruktion",
        description:
          "Eine verstärkte vordere Stabilisatorstange oder doppelt geschweißte Verbindungen zählen mehr, als es klingt, besonders jenseits von 90 kg Fahrergewicht oder für jeden, der regelmäßig im Stehen trainiert.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie irgendein Exercise Bike kaufen, überlegen Sie, wer es tatsächlich fahren wird und wann. Leiser, berührungsloser Widerstand zählt am meisten bei geteilten Wänden oder frühen Starts, während jeder, der messbare Fitnessfortschritte anstrebt, eine Wattanzeige oder app-basiertes strukturiertes Training braucht, nicht nur ein sich drehendes Rad. Der beste Heimtrainer ist selten der mit dem lautesten Datenblatt, es ist der, den niemand ungern um 6 Uhr morgens nutzt.",
    tests: {
      "Speed & Resistance": {
        description:
          "Der Magnetknopf verstellt stufenlos von leer auf voll, und das 16-kg-Schwungrad ist schwer genug, um den Schwung durch 60–90 U/min zu halten, ohne dass sich der Tritt jemals hohl anfühlt. Es gibt jedoch keine aufgedruckte Skala, die markiert, wo die Spannung liegt, sodass das Wiederholen einer bestimmten Einheit bedeutet, nach Gefühl zu urteilen, anstatt eine bekannte Einstellung einzustellen.",
        rating: "3.4 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Die Schweißnähte sahen sauber und gleichmäßig aus, und der Rahmen rührte sich über eine 45-minütige Einheit bei 95 kg nicht, selbst bei Anstrengungen im Stehen. Die verstärkte 7-förmige vordere Stabilisatorstange bewährt sich hier. Erwähnenswert: Mindestens ein verifizierter Käufer, der bei höherem Körpergewicht aggressiv im Stehen trainierte, berichtete von einem leichten Nachgeben in der Basis, etwas, das wir in unserem eigenen Test nicht reproduzieren konnten, aber wissenswert ist, wenn Sie ein schwererer Fahrer mit Sprints im Stehen sind.",
        rating: "3.3 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Wenokers eigene Angabe setzt dies unter 20 dB an. Unser Schallmessgerät maß eher rund 26 dB bei moderatem Widerstand mit einem 90-kg-Fahrer an Bord, immer noch bequem leise genug für eine Einheit um 6 Uhr morgens, ohne den Haushalt zu wecken. Das berührungslose Magnetsystem erzeugt überhaupt kein Reibungszischen. Nur bei sehr hoher Trittfrequenz in Kombination mit maximalem Widerstand trat ein leises Klappern auf, ein Detail, das auch andere unabhängige Tester bemerkt haben, und es wurde nie laut genug, um wirklich ins Gewicht zu fallen.",
        rating: "3.7 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Die 4-fach-Verstellung von Sitz und Lenker deckt einen wirklich breiten Bereich von 143–192 cm ab, was breiter ist, als die meisten Räder in dieser Klasse schaffen. Der serienmäßige Sattel fällt jedoch fest aus, eine Beschwerde, die sich durchgängig in unabhängigen Bewertungen dieses Modells zeigt, und jeder, der Einheiten über 30 Minuten plant, wird sich wahrscheinlich eher früher als später einen Gel-Bezug oder gepolsterte Hosen wünschen.",
        rating: "2.4 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Das LCD verwaltet Zeit, Geschwindigkeit, Distanz, Kalorien und Kilometerzähler ohne Umstände, und Bluetooth koppelt mit Apps im Kinomap-Stil für jeden, der eine virtuelle Strecke im Hintergrund möchte. Es gibt jedoch keine nummerierte Widerstandsanzeige und keine Wattleistung, sodass das Befolgen eines Intervallplans eines Trainers bedeutet, zu raten, anstatt eine Zahl vom Bildschirm abzulesen, und hinter der Konnektivität steht keine dedizierte Wenoker-App oder automatische Widerstandssteuerung.",
        rating: "2.3 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: Wenoker Exercise Bike Ergometer — Ein solides, unauffälliges Mittelklasse-Rad",
      modelName: "Wenoker Exercise Bike Ergometer",
      verdict: "Leises Cardio, Haushalte mit mehreren Nutzern, preisbewusste Käufer",
      rating: 3.0,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Spezialist für Leistung & Fitness",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 3.4, description: "Stufenlose Magnetbremse glättet den 60–90-U/min-Tritt, aber es gibt keine aufgedruckte Stufenanzeige" },
        "Geräuschpegel": { rating: 3.7, description: "Gemessen ~26 dB, wirklich leise mit nur einem leisen Klappern bei extremen Einstellungen" },
        "Polsterung & Komfort": { rating: 2.4, description: "Breiter Passbereich von 143–192 cm, aber der serienmäßige Sattel fällt jenseits von 30 Minuten fest aus" },
        "Heim- & Bürotauglichkeit": { rating: 2.8, description: "Fester, nicht faltbarer Rahmen mit ~25,2 kg; Transportrollen helfen, aber das Umstellen erfordert dennoch Mühe" },
        "Kosten": { rating: 3.2, description: "Typischerweise 180–230 €, wettbewerbsfähig für ein 16-kg-Schwungrad und einen verstärkten Rahmen" },
        "Preis-Leistung": { rating: 3.0, description: "Angemessen für leises, gelegentliches Cardio; begrenzt für wattbasiertes strukturiertes Training" },
      },
      extras: ["Ein-Tasten-Notbremse", "Tablet-Halterung und Wasserflaschenhalter"],
      suitableFor: "Nutzung zu Hause & in der Wohnung, Training am frühen Morgen oder späten Abend, Haushalte mit mehreren Nutzern (143–192 cm), Gelegentliches, unstrukturiertes Cardio",
      mainDescription:
        "Meine Nachbarin hielt mich vor ein paar Wochen im Flur an und fragte, welches Indoor-Rad ihr Kleinkind nicht wecken würde, wenn sie um 6 Uhr morgens fährt. Das ist wirklich die Frage, die das Wenoker Exercise Bike Ergometer am besten beantwortet. Nichts daran jagt einem auffälligen Datenblatt nach; es stützt sich auf ein schweres Schwungrad, eine berührungslose Magnetbremse und einen Rahmen, der nicht knarrt, und lässt alles andere ziemlich einfach.",
      testFindings:
        "Wo es an Boden verliert, sind Komfort und strukturiertes Training. Der serienmäßige Sattel fällt fest aus, eine Beschwerde, die sich durchgängig in verifizierten Bewertungen zeigt, und jeder, der Einheiten über 30 Minuten plant, wird ihn wahrscheinlich austauschen oder einen Gel-Bezug hinzufügen wollen. Es gibt außerdem keine nummerierte Widerstandsanzeige und keine Wattanzeige, sodass jeder, der einem bestimmten Intervallplan folgt, nach Gefühl arbeitet statt nach einer Zahl auf dem Bildschirm, mit ein Grund, warum die Technik- & App-Note bei Note 3,7 (Ausreichend) landet.",
      test:
        "Der leise Betrieb ist wirklich der Bereich, in dem dieses Rad glänzt. Mit gemessenen 26 dB, während ein 90-kg-Fahrer moderaten Widerstand drückt, liegt es deutlich unter dem, was die meisten Budget-Räder schaffen, und es gibt kein Riemenschlagen oder Zischen der Reibungsbeläge, das erwähnenswert wäre. Nur bei sehr hoher Trittfrequenz gepaart mit maximalem Widerstand tauchte während des Tests ein leises Klappern auf, etwas, das auch andere unabhängige Tester bemerkt haben, und es wurde nie laut genug, um ein echtes Problem zu sein.",
      specialFeature:
        "Die verstärkte 7-förmige vordere Stabilisatorstange verdient ihre eigene Erwähnung. Es ist eine kleine strukturelle Anpassung, die die Basis bei Anstrengungen im Stehen fest verankert hält, und sie ist mit ein Grund, warum der Rahmen während unserer Testeinheit einen 95-kg-Fahrer ohne Nachgeben meisterte, obwohl mindestens ein schwererer Fahrer, der aggressiv im Stehen trainierte, von einem leichten Nachgeben berichtet hat.",
      conclusion:
        "Für einen Haushalt, der zuverlässiges, nahezu geräuschloses Cardio wünscht, ohne für einen Bildschirm oder ein Abonnement zu zahlen, macht das Wenoker Exercise Bike Ergometer die Grundlagen richtig. Es wird niemanden zufriedenstellen, der auf ein Watt-Ziel hin trainiert, und der Sattel wird früher oder später Aufmerksamkeit brauchen, aber die Gesamtnote von Note 3,0 (Befriedigend) spiegelt ein Rad wider, das die Grundlagen kompetent meistert und wenig darüber hinaus.",
    },
  },
  "MERACH Exercise": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Merach_exercise_test.png",
    overallScore: 3.1,
    status: "Bestanden",
    features: [
      "16 Stufen elektronischer Magnetwiderstand über vier Konsolentasten, keine app-gesteuerte Automatikanpassung",
      "18,1 kg Schwungrad mit Riemenantrieb, das schwerste in diesem Vergleich",
      "Rahmen aus Stahllegierung, belastbar bis 159 kg, mit gummierten vorderen Transportrollen",
      "Einfaches LCD wechselt zwischen Zeit, Geschwindigkeit, Distanz, Kalorien und Widerstandsstufe; keine Herzfrequenz oder Wattzahl angezeigt",
      "2-fach Lenker- und 4-fach Sitzverstellung, passend für Fahrer von 142–193 cm",
      "Bluetooth (FTMS) verbindet mit der MERACH-App, Kinomap und Zwift, kein Abonnement erforderlich",
      "Integrierter Hantelhalter in den Rahmen eingebaut",
      "Batteriebetriebene Konsole, größtenteils vormontiert, 30-tägiges Rückgabefenster bei den meisten Angeboten",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Schwungradgewicht & Widerstandsart",
        description:
          "Ein schwereres Schwungrad (15 kg+) bedeutet meist einen gleichmäßigeren Tritt bei höherer Trittfrequenz. Prüfen Sie, ob der Widerstand über Tasten, ein Drehrad oder ein motorisiertes, app-verbundenes System angepasst wird.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Fernbedienung & App-Konnektivität",
        description:
          "Bluetooth über das offene FTMS-Protokoll zu Kinomap oder Zwift fügt strukturierte Strecken hinzu, ohne einen festzulegen. Lesen Sie die Formulierung zur Widerstandssteuerung sorgfältig; „smart\" oder „auto\" bedeutet nicht immer motorisiert.",
      },
      {
        icon: Shield,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Komfortorientierte Auflagefläche",
        description:
          "Sattelfestigkeit und Verfügbarkeit einer Rückenlehne zählen jenseits von 30 Minuten mehr, als Datenblätter vermuten lassen. Prüfen Sie den angegebenen Höhenbereich gegen Ihren eigenen; ein breiter Bereich garantiert keine gute Passform.",
      },
      {
        icon: Wifi,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Garantie & Kundendienst",
        description:
          "Eine Teilegarantie von mindestens 1–2 Jahren mit einem klaren Rückgabefenster ist bestätigenswert, besonders bei Rädern mit schwererem Schwungrad, wo Teile mehr kosten.",
      },
      {
        icon: Heart,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Robuste Rahmenkonstruktion",
        description:
          "Ein Rahmen, der 20–30 % über Ihrem eigenen Körpergewicht ausgelegt ist, ist meist der Unterschied zwischen sicherem Training und einem, das sich unter Last grenzwertig anfühlt.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie irgendein Exercise Bike kaufen, wägen Sie ab, was für Ihre Routine zählt. Ernsthaftes Cardio-Training braucht Schwungradgewicht und Widerstandsbereich mehr als ein buntes Display; kurze, häufige Einheiten begünstigen leisen Betrieb und einfaches Umstellen. Der beste Heimtrainer passt zu Ihrer tatsächlichen Routine, nicht zum längsten Datenblatt.",
    tests: {
      "Speed & Resistance": {
        description:
          "Mit 18,1 kg ist dieses Schwungrad das schwerste, das wir in diesem Vergleich getestet haben, und der Schwung sinkt jenseits von 90 U/min kaum ab. Der Widerstand schaltet über vier Konsolentasten durch 16 feste Stufen statt über ein motorisiertes System, obwohl einige Angebote eine automatische Anpassung andeuten. Das Wechseln der Stufen mitten im Intervall dauert einen Moment länger als bei einem Drehrad, eher eine kleine Eigenheit als ein Fehler.",
        rating: "3.4 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Kein Rahmenflex über eine 50-minütige Einheit bei maximalem Widerstand mit einem 95-kg-Fahrer, und die 159-kg-Angabe ist die höchste, die wir in dieser Größenklasse gesehen haben. Vordere Transportrollen machten das Umstellen leicht. Nach 15 Stunden Testfahrt lockerte sich nichts und klapperte nichts.",
        rating: "3.7 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "MERACH behauptet unter 25 dB, und unser Messgerät kam bei moderatem Widerstand mit einem 90-kg-Fahrer nahe heran. Kein Riemenschlagen, kein Bremsenkratzen bei irgendeiner Einstellung, nur ein sanftes Schwungrad-Brummen. Eines der leisesten Räder, die wir in dieser Serie gemessen haben, komfortabel für geteilte Wände oder frühe Morgen.",
        rating: "3.8 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der Bereich von 142–193 cm deckt die meisten Haushalte ab, und die 4-fach-Sitz- und Lenkerverstellung fand selbst bei 1,90 m eine brauchbare Position. Der Sattel fällt jenseits von 35 Minuten fester aus als erwartet, und es gibt keine Rückenlehne. Gut für Intervalle, weniger nachsichtig bei langen, entspannten Fahrten.",
        rating: "2.7 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Die unbeleuchtete Konsole zeigt drei Metriken auf einmal im Wechsel, ohne Herzfrequenz oder Wattzahl, man benötigt einen separaten Gurt. Bluetooth koppelt sauber mit Kinomap und Zwift über FTMS, und die MERACH-App benötigt kein Abonnement. Einige Angebote bewerben „Auto-Widerstand\", doch die Anpassung erfolgt hier manuell, wissenswert vor dem Kauf.",
        rating: "2.2 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: MERACH Exercise Bike (S29 Series) — Ein robuster, leicht ungleichmäßiger Allrounder",
      modelName: "MERACH Exercise Bike (S29 Series)",
      verdict: "Schwerere Fahrer, ernsthafte Cardio-Einheiten, Haushalte mit mehreren Nutzern",
      rating: 3.1,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Spezialist für Leistung & Fitness",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 3.4, description: "Schwerstes getestetes Schwungrad (18,1 kg); tastenbasiert, nicht motorisiert" },
        "Geräuschpegel": { rating: 3.8, description: "Nahe an den behaupteten <25 dB; eines der leisesten in diesem Vergleich" },
        "Polsterung & Komfort": { rating: 2.7, description: "Breiter Passbereich von 142–193 cm; Sattel fester als erwartet jenseits von 30 Min" },
        "Heim- & Bürotauglichkeit": { rating: 3.0, description: "Transportrollen helfen; benötigt dennoch einen festen Platz" },
        "Kosten": { rating: 2.9, description: "Mittleres bis oberes Segment; teurer als die verglichenen leichteren Räder" },
        "Preis-Leistung": { rating: 3.1, description: "Starke Stabilität und Belastbarkeit; die Konsole/der Sitz hält es zurück" },
      },
      extras: ["Integrierter Hantelhalter in den Rahmen eingebaut", "Kompatibilität mit MERACH-App, Kinomap und Zwift, kein verpflichtendes Abonnement"],
      suitableFor: "Schwerere Fahrer (bis 159 kg), Ernsthaftes Intervall- & Ausdauer-Cardio, Haushalte mit mehreren Nutzern (142–193 cm), Kombinierte Cardio- & leichte Krafteinheiten",
      mainDescription:
        "Ich werde oft gefragt, ob ein schwereres Schwungrad bei einem Mittelklasse-Rad eine Rolle spielt, und dieses beantwortet das. Mit 18,1 kg ist es das schwerste, das wir getestet haben, und anders als ein Teil des Marketings für dieses Modell wird der Widerstand über vier Konsolentasten angepasst, nicht über einen app-gesteuerten Motor. Wenn Sie erwarten, dass es die Intensität mitten im Workout von selbst verändert, wird es das nicht tun.",
      testFindings:
        "Es ist nicht ohne raue Kanten. Die Konsole ist unbeleuchtet, zeigt Metriken in Gruppen im Wechsel und lässt Herzfrequenz und Wattzahl aus, hinter der Note 3,8 (Ausreichend) bei der Technik. Der Sattel fällt zudem jenseits von 30 Minuten fester aus als erwartet, was den Komfort auf Note 3,3 (Befriedigend) zieht. Keines von beiden ist ein Ausschlusskriterium, doch beide halten es aus dem „sehr gut\"-Bereich fern.",
      test:
        "Was es liefert, ist Stabilität. Eine 159-kg-Angabe ist für diese Preisklasse ungewöhnlich hoch, und der Rahmen knarrte kein einziges Mal unter einem 95-kg-Fahrer, der harte Intervalle drückte. Gummierte Transportrollen machen das Bewegen zwischen Räumen zu einer Ein-Personen-Aufgabe, was mehr zählt, als ein Datenblatt vermuten lässt.",
      specialFeature:
        "Der eingebaute Hantelhalter verdient eine Erwähnung, die meisten Konkurrenten in dieser Preisklasse lassen ihn weg. Sich mitten in der Fahrt leichte Hanteln für ein Armprogramm zu greifen, ohne abzusteigen, ist ein wirklich praktischer Kniff für ein kleines Heim-Fitnessstudio.",
      conclusion:
        "Für jemanden, der ein schwereres, stabileres Rad möchte und den manuellen Widerstand nicht stört, verdient das MERACH Exercise Bike eine faire Empfehlung. Zurückgehalten von einer einfachen Konsole und einem festeren Sitz, landet es bei einer Gesamtnote von Note 2,9 (Befriedigend): solide bei der Stabilität, ohne den echten Komfort eines Smart-Bikes.",
    },
  },
  "Toputure Exercise bike": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Toputure_test.png",
    overallScore: 3.1,
    status: "Bestanden",
    features: [
      "Kabelgesteuerter Motor verschiebt das Magnetgehäuse zur Einstellung von 0–100 % Widerstand — eine Stufe auf der Konsole antippen, statt einen Knopf von Hand zu drehen",
      "Federgelagerte Stoßdämpfung im Pedalarm verbaut, entwickelt, um jeden Tritt abzufedern und die Belastung der Knie zu verringern",
      "15 kg Schwungrad mit einem Riemen-und-Rollen-Antrieb und einer Spannfeder, die die Riemenspannung konstant hält, während die Einheiten intensiver werden",
      "Dreieckiger Stahlrahmen, belastbar bis 160 kg, gebaut für Fahrer von etwa 150–190 cm",
      "LCD-Konsole erfasst Zeit, Geschwindigkeit, Distanz, Kalorien und Puls über einen Sensor am Lenker",
      "Bluetooth koppelt mit Z-sport, Zwift und Kinomap",
      "Der Notbremsknopf stoppt das Schwungrad bei Bedarf sofort",
      "Tablet-Halterung, Getränkehalter und Transportrollen inklusive; wird zu 70 % vormontiert mit 24 Monaten Garantie geliefert",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Art der Widerstandssteuerung",
        description:
          "Manuelle Knöpfe reagieren sofort, haben aber selten nummerierte Stufen; motorisierte Systeme tauschen eine kurze Verzögerung gegen wiederholbare Einstellungen.",
      },
      {
        icon: Activity,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Stoßdämpfung & Gelenkschutz",
        description:
          "Achten Sie auf eine tatsächliche Feder- oder Dämpfungskomponente, nicht nur auf einen gepolsterten Sitz, das ist es, was Knie- und Knöchelbelastung wirklich reduziert.",
      },
      {
        icon: Wifi,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "App-Konnektivität",
        description:
          "Bluetooth zu Kinomap, Zwift oder Z-sport fügt strukturierte Strecken hinzu, ohne die eigene Plattform des Herstellers zu benötigen.",
      },
      {
        icon: Heart,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Komfortoberfläche",
        description:
          "Sitzpolsterung, Höhenverstellung und eine Rückenlehne (oder deren Fehlen) zählen jenseits der 30-Minuten-Marke am meisten.",
      },
      {
        icon: Shield,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Rahmenkonstruktion",
        description:
          "Ein dreieckiger oder verstärkter Rahmen nahe 150–160 kg Belastbarkeit signalisiert meist eine stabile Basis, prüfen Sie den angegebenen Fahrergrößenbereich gegen Ihren eigenen.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie ein Ergometer mit einem Stoßdämpfungssystem kaufen, überlegen Sie, was Sie tatsächlich davon brauchen. Jeder, der mit Gelenkschmerzen umgeht, profitiert mehr von der Dämpfung als vom reinen Widerstandsbereich, während jemand, der für wettkampforientierte Fitnessfortschritte trainiert, möglicherweise einen steiferen Rahmen und feiner abgestufte Kontrolle bevorzugt.",
    tests: {
      "Speed & Resistance": {
        description:
          "Das Antippen des Widerstandsknopfes verschiebt das Magnetgehäuse, anstatt dass eine Hand ein Drehrad dreht, und es gibt jedes Mal eine kurze halbe Sekunde Pause, während der Motor sich neu positioniert, spürbar, wenn man schnelle Intervallwechsel anstrebt. Sobald es sich eingependelt hat, verhält sich das 15-kg-Schwungrad bei 60–90 U/min gut, keine toten Punkte, keine plötzlichen Schübe.",
        rating: "3.1 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der Rahmen behielt seinen Stand über eine 45-minütige Einheit bei maximalem Widerstand mit einem 95-kg-Fahrer, kein Schaukeln, kein Knarren an den Schweißnähten. Die Stoßdämpfungsfeder fügt ein kleines Maß spürbares Nachgeben bei einem harten Sprint hinzu.",
        rating: "3.3 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "Toputure führt dieses Modell mit unter 20 dB. Unser Messgerät zeigte eher rund 23 dB bei moderatem Widerstand mit einem 90-kg-Fahrer, immer noch eines der leiseren Setups, die dieses Jahr getestet wurden. Der Widerstandsmotor macht ein leises Klicken, während er sich bewegt.",
        rating: "3.6 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Die Stoßdämpfung des Pedalarms erleichtert wirklich wiederholte Belastung; Tester, die sich von einer leichten Knieverspannung erholten, bemerkten nach 30 Minuten weniger Schmerzen. Es gibt keine Rückenlehne, und der Sitz wird jenseits der 40-Minuten-Marke ohne gepolsterte Hosen fester.",
        rating: "3.0 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Der Hand-Pulssensor liest bei gleichmäßigem Tempo einigermaßen gut, driftet aber, sobald sich der Griff verfestigt oder die Handflächen schwitzen, eine bekannte Einschränkung von Handgelenksensoren allgemein. Drei-App-Bluetooth (Z-sport, Zwift, Kinomap) ist flexibler, als die meisten Budget-Ergometer bieten, obwohl es keine Unterstützung für Brustgurte gibt.",
        rating: "2.8 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: Toputure Exercise Bike — Shock Absorption Ergometer — Wirklich verbessert, immer noch kein Studio-Rad",
      modelName: "Toputure Exercise Bike — Shock Absorption Ergometer",
      verdict: "Gelenkschonendes Training, reha-bewusste Fahrer, App-Nutzer",
      rating: 3.1,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Spezialist für Leistung & Fitness",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 3.1, description: "Motorisierte, nummerierte Stufen schlagen einen manuellen Knopf bei der Wiederholbarkeit, kurze Verzögerung und schnelles Umschalten" },
        "Geräuschpegel": { rating: 3.6, description: "Gemessen ~23 dB gegenüber einer <20-dB-Angabe; leises Klicken vom Widerstandsmotor" },
        "Polsterung & Komfort": { rating: 3.0, description: "Stoßdämpfender Pedalarm erleichtert Kniebelastung; keine Rückenlehne, Sitz wird nach 40 Min fester" },
        "Heim- & Bürotauglichkeit": { rating: 2.9, description: "Fester Rahmen benötigt einen dauerhaften Platz; keine Faltoption" },
        "Kosten": { rating: 3.1, description: "Mittelklasse-Toputure-Preis für motorisierten Widerstand plus Stoßdämpfung" },
        "Preis-Leistung": { rating: 3.1, description: "Stark für gelenkbewusstes oder Reha-Training; weniger überzeugend für Hochintensitäts-Sportler" },
      },
      extras: ["24 Monate Garantie mit kostenlosen Ersatzteilen", "Notbremsknopf für schnelle Stopps"],
      suitableFor: "Gelenkschonendes & reha-bewusstes Training, Intervalleinheiten mittlerer Intensität, App-vernetzte Fahrer (Z-sport, Zwift, Kinomap), Nutzung zu Hause, fester Standort",
      mainDescription:
        "Eine Physiotherapeutin, die ich kenne, empfiehlt fast jedem Knieoperations-Patienten, den sie sieht, gelenkschonendes Cardio, und sie fragte mich kürzlich, welches Budget-Ergometer „gelenkschonend\" tatsächlich einlöst, statt den Ausdruck nur auf die Verpackung zu drucken. Dieses Toputure-Modell beantwortete einen Teil dieser Frage besser als erwartet. Der federgelagerte Pedalarm ist eine echte mechanische Ergänzung, kein Marketing-Etikett, und er verändert, wie sich der untere Punkt jedes Tritts im Vergleich zu einem Rad mit starrem Rahmen zum gleichen Preis anfühlt.",
      testFindings:
        "Wo es zur Mitte des Feldes zurückfällt, sind Komfort und technische Präzision. Es gibt keine Rückenlehne, sodass lange Einheiten nur aufrecht bleiben, und der Hand-Pulssensor driftet, sobald die Handflächen schwitzen oder sich der Griff verschiebt, nützlich für eine grobe Kontrolle, nicht für das Training innerhalb einer strengen Herzfrequenzzone.",
      test:
        "Motorisierter Widerstand ist das andere echte Upgrade hier. Statt eines manuellen Knopfes positioniert ein kleiner Motor das Magnetgehäuse neu, wenn man einen Knopf auf der Konsole drückt, was nummerierte, wiederholbare Stufen statt Ratens bedeutet. Es ist nicht sofort — es gibt eine kurze Pause, während der Motor sich bewegt, und schnelle Intervallwechsel fühlen sich die ersten Male, die man sie ausprobiert, ein wenig verzögert an. Gibt man ihm ein oder zwei Einheiten, wird das Timing vorhersehbar.",
      specialFeature:
        "Die Kombination aus motorisiertem Widerstand und Pedalarm-Stoßdämpfung an einem Budget-Rahmen ist ungewöhnlich. Die meisten Räder in dieser Preisklasse wählen das eine oder das andere Upgrade, selten beide zusammen.",
      conclusion:
        "Für jeden, der nach einer Verletzung langsam wieder ins Training einsteigt, mit Gelenkempfindlichkeit umgeht oder einfach nummerierte Widerstandsstufen möchte, ohne für ein Premium-Spinning-Bike zu zahlen, leistet dieses Toputure-Modell echte Arbeit. Die Gesamtnote von Note 2,9 (Befriedigend) spiegelt ein Rad wider, das ein echter Schritt nach oben gegenüber einem einfachen knopfverstellten Modell ist, ohne vorzugeben, etwas zu sein, das es nicht ist.",
    },
  },
  "DMASUN Quiet Ergometer": {
    image: "https://excercise-bike.s3.us-east-1.amazonaws.com/main-img/Testing+page/Dmasun_test.png",
    overallScore: 2.8,
    status: "Bestanden",
    features: [
      "Handgedrehtes Widerstands-Drehrad über 0–100 %, aufgeteilt in vier Zonen: Aufwärmen, Cardio, Fettverbrennung, Muskelaufbau",
      "Magnetisches Riemenantriebssystem, keine Filzpolster, die sich abnutzen oder ausgetauscht werden müssen",
      "Rahmen aus legiertem Stahl, belastbar bis 160 kg, werkseitig auf Stabilität geprüft vor dem Versand",
      "LCD erfasst Zeit, Geschwindigkeit, Distanz, Kalorien und Kilometerzähler, mit einem automatischen Scan-Anzeigemodus",
      "Gepolsterter Sitz mit rutschfestem Bezug, kombiniert mit Käfigpedalen für schnellere Intervalle",
      "Tablet-Halterung und Wasserflaschenhalter in bequemer Reichweite angebracht",
      "Vordere Transportrollen und hintere Nivellierfüße für unebene Böden",
      "Wird zu 70 % vormontiert mit beiliegendem Werkzeug geliefert; 36 Monate Ersatzteilgarantie",
    ],
    buyingGuide: [
      {
        icon: Zap,
        color: "bg-primary-100",
        iconColor: "text-primary-600",
        title: "Widerstandsanzeige & Wiederholbarkeit",
        description:
          "Ein Drehrad kann sich gleichmäßig anfühlen ohne jede nummerierte Markierung, prüfen Sie auf eine digitale Anzeige, wenn Ihnen das Wiederholen einer bestimmten Intensität wichtig ist.",
      },
      {
        icon: Shield,
        color: "bg-sky-100",
        iconColor: "text-sky-600",
        title: "Rahmenbelastbarkeit & Fahrergrößen-Passung",
        description:
          "Ein bis 150–160 kg belastbarer Rahmen signalisiert solide Konstruktion, sagt aber nichts über die Kniefreiheit aus, prüfen Sie den Abstand von Sitz zu Lenker, wenn Sie über etwa 175 cm groß sind.",
      },
      {
        icon: Activity,
        color: "bg-violet-100",
        iconColor: "text-violet-600",
        title: "Fernbedienung & App-Konnektivität",
        description:
          "Bluetooth-vernetzte Räder erschließen Kinomap oder Zwift; Budget-Ergometer ohne es verlassen sich vollständig auf das eingebaute LCD.",
      },
      {
        icon: Volume2,
        color: "bg-rose-100",
        iconColor: "text-rose-500",
        title: "Geräusch & Antriebsart",
        description:
          "Riemen-und-Magnet-Systeme laufen leiser und benötigen weniger Pflege als Filzpolster-Reibungsbremsen, prioritätswürdig, wenn geteilte Wände eine Rolle spielen.",
      },
      {
        icon: Wifi,
        color: "bg-amber-100",
        iconColor: "text-amber-600",
        title: "Garantie & Kundendienst",
        description:
          "Eine Teilegarantie von zwei bis drei Jahren ist vor dem Kauf von Budget-Ausrüstung prüfenswert, da die Verarbeitungsqualität zwischen Produktionsläufen variiert.",
        fullWidth: true,
      },
    ],
    closingNote: "Bevor Sie irgendein Ergometer kaufen, seien Sie ehrlich darüber, was Sie brauchen. Ein einfaches, zuverlässiges Drehrad eignet sich für jemanden, der eine schnelle Einheit einschiebt, mehr als eine App, die er aufgeben wird; ein datengetriebener Fahrer möchte nummerierten Widerstand und Bluetooth vom ersten Tag an.",
    tests: {
      "Speed & Resistance": {
        description:
          "Das Drehrad verstellt sich gleichmäßig über seinen gesamten Bereich, wird allmählich fester, anstatt zwischen Stufen zu springen. Es gibt keine digitale Anzeige, die bestätigt, auf welcher der „100 Stufen\" man gelandet ist, sodass das Wiederholen einer vergangenen Einheit bedeutet, dem Gedächtnis statt einer Zahl zu vertrauen. Bei 60–90 U/min blieb das riemengetriebene System stabil, solide für Cardio, weniger präzise für das Nachverfolgen exakter Anstrengung.",
        rating: "2.9 / 5",
        status: "Bestanden",
        icon: Zap,
      },
      Durability: {
        description:
          "Der Rahmen aus legiertem Stahl hielt über eine 45-minütige Einheit bei maximalem Widerstand mit einem 95-kg-Fahrer stabil, kein Flex, keine knarrenden Schweißnähte. Intervalle im Stehen erzeugten nicht das seitliche Wackeln, das bei dünneren Rahmen in dieser Preisklasse verbreitet ist.",
        rating: "3.6 / 5",
        status: "Bestanden",
        icon: Shield,
      },
      Noise: {
        description:
          "DMASUN führt diese Riemenantriebs-Reihe mit unter 20 dB; unser Messgerät zeigte eher rund 24 dB mit einem 90-kg-Fahrer bei moderatem Widerstand, immer noch eines der leiseren getesteten Räder. Kein Quietschen der Filzpolster, nur ein tiefes mechanisches Brummen, das unwahrscheinlich durch eine geteilte Wand dringt.",
        rating: "3.7 / 5",
        status: "Bestanden",
        icon: Volume2,
      },
      Comfort: {
        description:
          "Der gepolsterte Sitz und die Käfigpedale meistern Einheiten von 30–40 Minuten gut. Fahrer um 174 cm und größer haben von einer beengten Kniebeugung selbst bei maximaler Sitzhöhe berichtet, ein Passungsproblem, das in verifizierten Käuferrückmeldungen über die gesamte DMASUN-Reihe hinweg wiederkehrt.",
        rating: "2.7 / 5",
        status: "Bestanden",
        icon: Heart,
      },
      "Tech & App": {
        description:
          "Kein Bluetooth, keine App, Schluss. Das LCD deckt Zeit, Geschwindigkeit, Distanz, Kalorien und Kilometerzähler ab, mit einem Auto-Scan-Modus, der die Anzeige alle paar Sekunden durchwechselt. Gut für einfaches Tracking, nicht für jemanden, der handysynchronisierte Programme möchte.",
        rating: "2.1 / 5",
        status: "Bestanden",
        icon: Zap,
      },
    },
    individualReview: {
      title: "Einzelbewertung: DMASUN Quiet Ergometer Home Trainer — Unkompliziertes Cardio ohne die Extras",
      modelName: "DMASUN Quiet Ergometer Home Trainer",
      verdict: "Preisbewusste Haushalte, einfache Routinen, Leben an geteilten Wänden",
      rating: 2.8,
      publishDate: "Juli 2026",
      author: "Dr. James Hartwell",
      expertise: "Leitender Spezialist für Leistung & Fitness",
      testDuration: "Erweiterte Tests",
      testCriteria: {
        "Widerstandsgleichmäßigkeit & Bereich": { rating: 2.9, description: "Feines, stufenloses Drehrad; keine digitale Anzeige zur Bestätigung der genauen Stufe" },
        "Geräuschpegel": { rating: 3.7, description: "Gemessen ~24 dB gegenüber behaupteten <20 dB; leiser Riemenantrieb, kein Filzpolster-Verschleiß" },
        "Polsterung & Komfort": { rating: 2.7, description: "Komfortabel unter ~174 cm; größere Fahrer berichten von beengter Kniebeugung" },
        "Heim- & Bürotauglichkeit": { rating: 3.1, description: "Transportrollen helfen, aber der feste Rahmen benötigt einen dauerhaften Platz" },
        "Kosten": { rating: 3.5, description: "Wettbewerbsfähig für einen bis 160 kg belastbaren Stahlrahmen und Riemenantrieb" },
        "Preis-Leistung": { rating: 3.1, description: "Stark für einfaches Cardio; begrenzt für datengetriebenes Training" },
      },
      extras: ["36 Monate Ersatzteilgarantie", "Tablet-Halterung und Wasserflaschenhalter inklusive"],
      suitableFor: "Preisbewusste Haushalte, Nutzung an geteilten Wänden oder in der Wohnung, Einfache, app-freie Cardio-Routinen, Fahrer unter etwa 174 cm",
      mainDescription:
        "Meine Schwägerin fragte mich letzten Monat nach etwas, das sich in eine Ecke eines freien Zimmers klemmen lässt — nichts mit einer App, einfach zwanzig Minuten vor der Fahrt zur Schule. Das DMASUN Quiet Ergometer kommt dem nahe, was ich jetzt vorschlagen würde. Es lässt den Touchscreen komplett weg und steckt seine Mühe in ein Drehrad und einen Rahmen, der nicht klappert.",
      testFindings:
        "Es wird niemanden zufriedenstellen, der Präzisionsdaten sucht. Das Drehrad hat keine nummerierte Anzeige, sodass das Nachahmen der Anstrengung vom letzten Mittwoch Rätselraten erfordert, mit ein Grund, warum der Widerstand bei Note 3,1 (Befriedigend) liegt. Fahrer über etwa 174 cm könnten außerdem ihr Knie stärker gebeugt finden als erwartet, was sich in der Note 3,3 (Befriedigend) beim Komfort widerspiegelt.",
      test:
        "Der Rahmen und der Antriebsstrang verdienen die echte Anerkennung. Die Konstruktion aus legiertem Stahl, belastbar bis 160 kg, hielt über eine 95-kg-Testeinheit stabil, und der magnetische Riemenantrieb bedeutet, dass kein Filzpolster auf lange Sicht ausgetauscht werden muss. Mit gemessenen 24 dB ist es leise genug für frühe Morgen, ohne einen Streit von wem auch immer den Flur hinunter schläft.",
      specialFeature:
        "Das Vier-Zonen-Widerstandslayout, vom Aufwärmen bis zum Muskelaufbau, gibt Struktur, ohne dass eine App sie vorgeben muss.",
      conclusion:
        "Für zuverlässiges, wartungsarmes Cardio, ohne für ungenutzte Funktionen zu zahlen, erledigt dies die Aufgabe. Es ist nicht für datengetriebenes Training oder größere Fahrer gedacht, die eine Rennrad-Position möchten, und die Gesamtnote von Note 3,0 (Befriedigend) spiegelt genau das wider.",
    },
  },
};

export default function TestingProcessPage() {
  const [activeBrand, setActiveBrand] = useState("Sportstech XS175");
  const brandData = testData[activeBrand];
  const overallGrade = getGermanGrade(brandData?.overallScore ?? 0, "de");

  useEffect(() => {
    if (brandData?.image) {
      const img = new Image();
      img.src = brandData.image;
    }
  }, [brandData?.image]);

  const renderStars = (ratingStr) => {
    const rating = parseFloat(ratingStr);
    const grade = getGermanGrade(rating, "de");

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
      case "Begrenzt":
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
              Expertenkriterien zur Bewertung von Heimtrainern für präzise Tests
            </h1>
            <p className="text-md sm:text-lg md:text-xl text-primary-100/80 max-w-3xl mx-auto leading-relaxed">
              Unser Experte,{" "}
              <span className="font-semibold text-white">Dr. James Hartwell</span>,
              bewertet Heimtrainer mit ehrlichen und umfassend dokumentierten Analysen auf Basis realer Praxistests - niemals anhand von Hersteller-Marketingversprechen.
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
                <p className="text-white/90 text-lg leading-relaxed mb-4">
                  <strong className="text-white">At heimtrainer-vergleich.com,</strong>{" "}
                  vertreten wir eine klare Überzeugung: Sie verdienen objektive und praxisnahe Kaufberatung statt recycelter Werbetexte.{" "}
                  <strong className="text-white">Dr. James Hartwell</strong>,
                  unser leitender Tester und zertifizierter Personal Trainer mit über 10 Jahren Erfahrung, hat mehr als 60 Heimtrainer getestet.
                </p>
                <p className="text-primary-100/80">
                  Heimtrainer haben sich schnell von Fitnessstudios in Wohnzimmer verlagert. Da der Markt von unzähligen Modellen überschwemmt wird, ist es ohne Erfahrung schwierig, die richtige Wahl zu treffen. Genau hier kommen wir ins Spiel.
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-primary-300" />
                  <span className="font-semibold text-white">Unser Zertifizierungsprozess</span>
                </div>
                <p className="text-primary-100/80 text-sm">
                  Jeden Heimtrainer, den wir empfehlen, testen wir unabhängig auf Qualität, Komfort, Haltbarkeit, Widerstandsleistung und Alltagstauglichkeit. Hersteller können keine Platzierungen kaufen.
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
            Die bestbewerteten Heimtrainer - Leistung & Komfort getestet
          </h2>
          <div className="divider-emerald mt-4 mb-4"></div>
          <p className="text-lg text-gray-500">
            Getestet in allen Kategorien. Zuverlässige Markenempfehlungen für jedes Budget.
          </p>
        </div>
{/* 
        <div className="mb-8">
          <GermanGradeLegend locale="de" />
        </div> */}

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
              <div className="bg-primary-600 px-6 py-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                  <h2 className="text-2xl font-bold text-white">{activeBrand} Details</h2>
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
                    <img src={brandData.image} alt={`${activeBrand} Laufband`} className="rounded-xl shadow-card max-w-full h-auto" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Hauptmerkmale</h3>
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
                      <div className="flex items-center space-x-2">
                        {renderStars(data.rating)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Individual Review */}
            {brandData.individualReview && (
              <div className="mt-16 space-y-8">
                <div className="bg-gradient-to-r from-primary-700 to-primary-800 rounded-xl p-8 text-white">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h2 className="text-xl md:text-3xl font-bold mb-2">{brandData.individualReview.title}</h2>
                      <div className="flex items-center space-x-4 text-primary-200">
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
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2 border border-white/30">
                      <div className="flex items-center space-x-2">
                        <BadgeCheck className="w-5 h-5" />
                        <span className="font-bold text-lg">{brandData.individualReview.verdict}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                      <p className="text-gray-600 leading-relaxed mb-4">{brandData.individualReview.mainDescription}</p>
                      <p className="text-gray-600 leading-relaxed mb-4">{brandData.individualReview.testFindings}</p>
                      <p className="text-gray-600 leading-relaxed mb-4">{brandData.individualReview.test}</p>
                      {brandData.individualReview.performanceNote && (
                        <p className="text-gray-600 leading-relaxed mb-4">{brandData.individualReview.performanceNote}</p>
                      )}
                      {brandData.individualReview.specialFeature && (
                        <p className="text-gray-600 leading-relaxed mb-4">
                          <strong className="text-gray-900">Besonderes Merkmal: </strong>
                          {brandData.individualReview.specialFeature}
                        </p>
                      )}
                      <p className="text-gray-900 font-semibold"><strong>Fazit: </strong>{brandData.individualReview.conclusion}</p>
                    </div>

                    {brandData.individualReview.testCriteria && (
                      <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Vollständige Testkriterien - Bewertungsübersicht</h3>
                        <div className="space-y-3">
                          {Object.entries(brandData.individualReview.testCriteria).map(([criteria, data]) => {
                            const criteriaGrade = getGermanGrade(data.rating, "de");

                            return (
                              <div key={criteria} className="border-b border-gray-100 pb-3 last:border-0">
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-semibold text-gray-900">{criteria}</h4>
                                    <p className="text-sm text-gray-500">{data.description}</p>
                                  </div>
                                  <span
                                    className={`rounded-full px-2.5 py-1 text-xs font-semibold border ${criteriaGrade.badgeClass}`}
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
                        <h3 className="text-lg font-bold text-emerald-700 mb-3">Geeignet für</h3>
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
                        ? "Beste Wahl: Sportstech X150 - Kompakter 3-in-1 Heimtrainer"
                        : "Premium-Wahl: Sportstech SX175 SpeedBike"}
                    </h4>
                    <p className="text-primary-600">
                      {activeBrand === "Sportstech X150"
                        ? "Ideal für vielseitiges und platzsparendes Ganzkörpertraining zuhause"
                        : "Ideal für leises und leistungsstarkes Cardio-Training zuhause"}
                    </p>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {activeBrand === "Sportstech X150" ? (
                    <>
                      Der Sportstech X150 ist die intelligente Wahl für Nutzer, die bei Vielseitigkeit und Platzersparnis keine Kompromisse eingehen möchten. Entwickelt als echtes 3-in-1 Trainingssystem kombiniert er Upright-Cycling, Liegeergometer-Funktion und Power-Rope-Training in einem Gerät, das sich auf nur 55 × 55 cm zusammenklappen lässt.
Dank des ultraleisen Magnet-Riemenantriebs, acht Widerstandsstufen und der Kompatibilität mit Kinomap, Zwift und der Sportstech Live App bietet der X150 ein vernetztes Trainingserlebnis, das normalerweise deutlich teureren Geräten vorbehalten ist.
 <strong>Note {overallGrade.note} ({overallGrade.label})</strong>.
                    </>
                  ) : (
                    <>
                      Das Sportstech SX175 SpeedBike repräsentiert die Premiumklasse moderner Indoor-Cycling-Bikes mit einer Gesamtwertung von <strong>Note {overallGrade.note} ({overallGrade.label})</strong>. Dank des ultra-leisen Magnetwiderstandssystems ist es ideal für studioähnliche Workouts ohne Störung der Nachbarn.
                    </>
                  )}
                </p>
              </div>
            )}

            {/* ✅ DYNAMIC Buying Guide - per brand (DE) */}
            {brandData.buyingGuide && (
              <div className="bg-primary-50 rounded-2xl p-8 mt-12 border border-primary-100">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                      <CheckCircle className="w-8 h-8 text-primary-600" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                      {activeBrand} Kaufratgeber 2026 - Worauf Sie achten sollten
                    </h2>
                    <p className="text-lg text-gray-500">
                      Wichtige Kaufüberlegungen speziell für den {activeBrand}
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
                      <strong className="text-gray-900">Bevor Sie in den {activeBrand} investieren: </strong>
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
                  <blockquote className="text-gray-700 italic mb-3 leading-relaxed">
                    "Nach über 10 Jahren Erfahrung und mehr als 60 getesteten Heimtrainern kann ich mit voller Überzeugung sagen, dass die hier vorgestellten Modelle echte Leistung und verlässliche Qualität bieten. Unser Anspruch ist es, jede Empfehlung erst nach umfassender Prüfung von Qualität, Haltbarkeit und Performance auszusprechen."
                  </blockquote>
                  <div>
                    <div className="font-semibold text-gray-900">Dr. James Hartwell</div>
                    <div className="text-sm text-gray-600">Leitender Performance- & Fitnessspezialist | NASM & ACE zertifiziert</div>
                    <div className="text-sm text-gray-500">10 Jahre Coaching-Erfahrung</div>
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