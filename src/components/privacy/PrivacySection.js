'use client';
import { useTranslations } from '@/contexts/LanguageContext';

export default function PrivacySection() {
  const t = useTranslations('about');

  const sections = [
    {
      id: 'introduction',
      title: 'Introduction and scope of the directive',
      paragraphs: [
        "At Exercise Bike Review, we place great value on the trust of our visitors and are committed to protecting your privacy. This privacy policy describes how we collect, use, store, and protect your personal data when you visit or interact with our website. Whether you're comparing exercise bikes, reading indoor cycling guides, exploring fitness equipment reviews, or subscribing to newsletters, your privacy remains our top priority.",
        "We understand that users may have concerns about the use of their data. This policy applies to all users of Exercise Bike Review and governs data collection and use in accordance with applicable data protection laws, including the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).",
        "We collect only the data necessary to provide our services, improve the user experience, and ensure the website's functionality. By using Exercise Bike Review, you acknowledge the practices described in this privacy policy."
      ]
    },
    {
      id: 'data-we-collect',
      title: 'Information We Collect',
      paragraphs: [
        "We may collect personal data such as your name, email address, IP address, phone number (if provided), and location data. This information is typically collected when you voluntarily fill out forms on our website.",
        "Non-personal data includes information that does not directly identify you, such as browser type, operating system, referral source, device information, and general website usage data.",
        "This data helps us improve the user experience, optimize exercise bike review content, analyze website performance, and deliver more relevant fitness-related information to our readers."
      ]
    },
    {
      id: 'use-of-data',
      title: 'How We Use Your Information',
      paragraphs: [
        "We use the collected information to provide, operate, and improve our services. This may include enhancing exercise bike comparison tools, optimizing review content, responding to inquiries, sending newsletters, and improving overall website functionality.",
        "In addition, aggregated and anonymized data may be used to analyze user behavior, improve website security, and better understand how visitors interact with our fitness and indoor cycling content.",
        "Your submitted ratings, comments, or product feedback may be displayed publicly unless you explicitly request anonymity."
      ]
    },
    {
      id: 'sharing-data',
      title: 'How We Share Information',
      paragraphs: [
        "We never sell, rent, or trade your personal data. However, we may share data with trusted third-party providers, such as hosting services, analytics providers, email marketing platforms, or technical support partners, to ensure the website functions properly.",
        "Some content on Exercise Bike Review contains affiliate links that redirect users to external retailer or manufacturer websites. These third-party websites operate independently and maintain their own privacy policies, over which we have no control.",
        "We encourage users to review the privacy policies of any external websites they visit through affiliate or promotional links."
      ]
    },
    {
      id: 'your-rights',
      title: 'Your Choices & Obligations',
      paragraphs: [
        "Depending on your location, you may have rights under data protection laws such as the GDPR or the CCPA. These rights may include access to your personal data, correction of inaccurate information, restriction of processing, or deletion of your data.",
        "You may also choose to disable cookies through your browser settings, unsubscribe from newsletters, or request that we no longer process your personal information.",
        "If you wish to exercise these rights or have any questions regarding your data, please contact us through our website contact page."
      ]
    },
    {
      id: 'other-info',
      title: 'Further important information',
      paragraphs: [
        "We may update this privacy policy from time to time to reflect changes in legal requirements, website functionality, affiliate relationships, or the services we provide.",
        "Continued use of Exercise Bike Review after updates are published constitutes acceptance of the revised privacy policy.",
        "We recommend checking this page regularly to stay informed about how we collect, use, and protect your information."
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
        Privacy Policy
        </h1>
      </div>
    </section>

      {/* Content Section */}
      <section className="bg-white py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <aside className="md:col-span-1 border p-6 rounded shadow-sm">
            <h2 className="text-xl text-black mb-4">Table of Contents:</h2>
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
            <div className="text-sm text-gray-600 italic">Effective July 30, 2026</div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">Your privacy is important</h2>
              <p className="text-gray-700 text-base mb-2">
                Exercise Bike Review is committed to full transparency regarding what data we collect about you, how it is used, and with which parties it may be shared.
              </p>
              <p className="text-gray-700 text-base">
                This privacy policy applies when you use our services. We offer users various options regarding the data we collect, use, and share, as described in this policy, our cookie policy, and our terms of service.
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
