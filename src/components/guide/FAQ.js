"use client";
import { useState } from "react";
import { useTranslations } from "@/contexts/LanguageContext";

export default function FAQ() {
  const t = useTranslations("guide.faq");
  const items = t("items");
  const [openItems, setOpenItems] = useState(new Set());

  const toggle = (id) => {
    const next = new Set(openItems);
    next.has(id) ? next.delete(id) : next.add(id);
    setOpenItems(next);
  };

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-primary-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-xl md:text-4xl font-bold text-gray-900 mb-3">
            {t("title")}
          </h2>
          <div className="divider-emerald mt-4"></div>
        </div>

        <div className="space-y-3">
          {Array.isArray(items) && items.map((item) => {
            const isOpen = openItems.has(item.id);
            return (
              <div
                key={item.id}
                className={`bg-white rounded-2xl shadow-card transition-all duration-300 border ${
                  isOpen ? "border-primary-300 shadow-emerald-sm" : "border-gray-100 hover:border-primary-200"
                }`}
              >
                <button
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left focus:outline-none"
                >
                  <span className={`text-base font-semibold transition-colors ${isOpen ? 'text-primary-700' : 'text-gray-800'}`}>
                    {item.question}
                  </span>
                  <span className={`ml-4 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${isOpen ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      {isOpen
                        ? <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
                        : <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                      }
                    </svg>
                  </span>
                </button>

                <div className={`overflow-hidden transition-all duration-400 ease-in-out ${isOpen ? "max-h-96 opacity-100 pb-5 px-6" : "max-h-0 opacity-0 px-6 pb-0"}`}>
                  <p className="text-gray-600 leading-relaxed text-sm border-t border-gray-100 pt-4">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
