'use client';
import { useTranslations } from '@/contexts/LanguageContext';

export default function PrivacySection() {
  const t = useTranslations('about');

  const sections = [
    {
      id: 'introduction',
      title: 'Einführung und Geltungsbereich der Richtlinie',
      paragraphs: [
        "Bei Exercise Bike Review legen wir großen Wert auf das Vertrauen unserer Besucher und verpflichten uns zum Schutz Ihrer Privatsphäre. Diese Datenschutzerklärung beschreibt, wie wir Ihre personenbezogenen Daten erfassen, verwenden, speichern und schützen, wenn Sie unsere Website besuchen oder mit ihr interagieren. Egal, ob Sie Heimtrainer vergleichen, Indoor-Cycling-Ratgeber lesen, Fitnessgeräte-Bewertungen durchsuchen oder unseren Newsletter abonnieren – Ihre Privatsphäre hat für uns höchste Priorität.",
        "Wir verstehen, dass Nutzer Bedenken hinsichtlich der Verwendung ihrer Daten haben können. Diese Richtlinie gilt für alle Nutzer von Exercise Bike Review und regelt die Datenerhebung und -verarbeitung gemäß den geltenden Datenschutzgesetzen, einschließlich der Datenschutz-Grundverordnung (DSGVO) und des California Consumer Privacy Act (CCPA).",
        "Wir erfassen nur die Daten, die erforderlich sind, um unsere Dienste bereitzustellen, die Benutzererfahrung zu verbessern und die Funktionalität der Website sicherzustellen. Durch die Nutzung von Exercise Bike Review erkennen Sie die in dieser Datenschutzerklärung beschriebenen Praktiken an."
      ]
    },
    {
      id: 'data-we-collect',
      title: 'Welche Informationen wir erfassen',
      paragraphs: [
        "Wir können personenbezogene Daten wie Ihren Namen, Ihre E-Mail-Adresse, IP-Adresse, Telefonnummer (falls angegeben) sowie Standortdaten erfassen. Diese Informationen werden in der Regel erhoben, wenn Sie freiwillig Formulare auf unserer Website ausfüllen.",
        "Nicht-personenbezogene Daten umfassen Informationen, die Sie nicht direkt identifizieren, wie Browsertyp, Betriebssystem, Verweisquelle, Geräteinformationen und allgemeine Nutzungsdaten der Website.",
        "Diese Daten helfen uns dabei, die Benutzererfahrung zu verbessern, Inhalte zu Heimtrainer-Bewertungen zu optimieren, die Website-Performance zu analysieren und unseren Lesern relevantere Fitnessinformationen bereitzustellen."
      ]
    },
    {
      id: 'use-of-data',
      title: 'Wie wir Ihre Informationen verwenden',
      paragraphs: [
        "Wir verwenden die gesammelten Informationen, um unsere Dienste bereitzustellen, zu betreiben und zu verbessern. Dazu gehören unter anderem die Verbesserung von Heimtrainer-Vergleichstools, die Optimierung von Bewertungsinhalten, die Beantwortung von Anfragen, der Versand von Newslettern sowie die Verbesserung der allgemeinen Website-Funktionalität.",
        "Darüber hinaus können aggregierte und anonymisierte Daten verwendet werden, um das Nutzerverhalten zu analysieren, die Sicherheit der Website zu verbessern und besser zu verstehen, wie Besucher mit unseren Fitness- und Indoor-Cycling-Inhalten interagieren.",
        "Von Ihnen eingereichte Bewertungen, Kommentare oder Produktfeedbacks können öffentlich angezeigt werden, sofern Sie nicht ausdrücklich Anonymität verlangen."
      ]
    },
    {
      id: 'sharing-data',
      title: 'Wie wir Informationen teilen',
      paragraphs: [
        "Wir verkaufen, vermieten oder handeln niemals mit Ihren personenbezogenen Daten. Allerdings können wir Daten mit vertrauenswürdigen Drittanbietern teilen, beispielsweise Hosting-Diensten, Analyseanbietern, E-Mail-Marketing-Plattformen oder technischen Support-Partnern, um die ordnungsgemäße Funktion der Website sicherzustellen.",
        "Einige Inhalte auf Exercise Bike Review enthalten Affiliate-Links, die Nutzer auf externe Händler- oder Hersteller-Websites weiterleiten. Diese Drittanbieter-Websites arbeiten unabhängig und verfügen über eigene Datenschutzrichtlinien, auf die wir keinen Einfluss haben.",
        "Wir empfehlen Nutzern, die Datenschutzrichtlinien aller externen Websites zu überprüfen, die sie über Affiliate- oder Werbelinks besuchen."
      ]
    },
    {
      id: 'your-rights',
      title: 'Ihre Wahlmöglichkeiten und Verpflichtungen',
      paragraphs: [
        "Abhängig von Ihrem Standort haben Sie möglicherweise Rechte gemäß Datenschutzgesetzen wie der DSGVO oder dem CCPA. Diese Rechte können den Zugang zu Ihren personenbezogenen Daten, die Berichtigung unrichtiger Informationen, die Einschränkung der Verarbeitung oder die Löschung Ihrer Daten umfassen.",
        "Sie können außerdem Cookies über Ihre Browsereinstellungen deaktivieren, Newsletter abbestellen oder verlangen, dass wir Ihre personenbezogenen Daten nicht weiter verarbeiten.",
        "Wenn Sie diese Rechte ausüben möchten oder Fragen zu Ihren Daten haben, kontaktieren Sie uns bitte über die Kontaktseite unserer Website."
      ]
    },
    {
      id: 'other-info',
      title: 'Weitere wichtige Informationen',
      paragraphs: [
        "Wir können diese Datenschutzerklärung gelegentlich aktualisieren, um Änderungen gesetzlicher Anforderungen, der Website-Funktionalität, von Affiliate-Beziehungen oder unserer angebotenen Dienste widerzuspiegeln.",
        "Die fortgesetzte Nutzung von Exercise Bike Review nach der Veröffentlichung von Aktualisierungen gilt als Zustimmung zur überarbeiteten Datenschutzerklärung",
        "Wir empfehlen, diese Seite regelmäßig zu überprüfen, um darüber informiert zu bleiben, wie wir Ihre Informationen erfassen, verwenden und schützen."
      ]
    }
  ];

  return (
    <>
      {/* Hero Section */}
      {/* // <section className="relative py-24 sm:py-32 bg-gradient-to-br from-primary-50 to-primary-100 overflow-hidden"> */}
        <section className="relative w-full py-28 sm:py-36 bg-primary-herobg text-white overflow-hidden">

      {/* Decorative Background Circles */}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid slice"
        >
          <circle cx="20%" cy="30%" r="200" fill="rgba(59, 130, 246, 0.05)" />
          <circle cx="80%" cy="70%" r="300" fill="rgba(59, 130, 246, 0.06)" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6 drop-shadow-sm">
        Datenschutzerklärung
        </h1>
      </div>
    </section>

      {/* Content Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <aside className="md:col-span-1 border p-6 rounded shadow-sm">
            <h2 className="text-xl text-black mb-4">Inhaltsverzeichnis:</h2>
            <ul className="space-y-2 text-blue-600 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="hover:underline text-md text-base/8">
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Main Content */}
          <div className="md:col-span-3 space-y-10">
            <div className="text-sm text-gray-600 italic">Gültig ab 30. Juli 2026</div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Ihre Privatsphäre ist wichtig</h2>
              <p className="text-gray-700 text-base mb-2">
                Exercise Bike Review verpflichtet sich zu vollständiger Transparenz darüber, welche Daten wir über Sie erfassen, wie diese verwendet werden und mit welchen Parteien sie gegebenenfalls geteilt werden.
              </p>
              <p className="text-gray-700 text-base">
                Diese Datenschutzerklärung gilt, wenn Sie unsere Dienste nutzen. Wir bieten unseren Nutzern verschiedene Optionen hinsichtlich der Daten, die wir erfassen, verwenden und weitergeben, wie in dieser Datenschutzerklärung, unserer Cookie-Richtlinie und unseren Nutzungsbedingungen beschrieben.
              </p>
            </div>

            {sections.map((section, idx) => (
              <div key={idx} id={section.id}>
                <h2 className="text-lg font-bold text-gray-900 mb-3">{section.title}</h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className="text-gray-700 text-base mb-4 leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
