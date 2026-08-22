import React, { useState } from 'react';
import { FAQ_DATA } from '../data/businessData';
import { ChevronDown, HelpCircle } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  return (
    <section className="py-20 bg-[#F5F2ED] text-[#2D241E] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center space-x-2 bg-[#C5A059]/15 border border-[#C5A059]/30 px-3 py-1 rounded-full text-[#8E2424] text-xs font-semibold mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#2D241E] mb-4">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6" />
          <p className="text-[#2D241E]/80 text-sm sm:text-base">
            Find answers regarding our tenting capacity, weatherproofing, custom mandap setup, and booking guidelines in Jaipur.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#E8E2D9] rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
            >
              <button
                onClick={() => toggleAccordion(idx)}
                className="w-full text-left p-5 flex items-center justify-between text-[#2D241E] font-semibold text-sm sm:text-base hover:text-[#8E2424] transition-colors cursor-pointer"
              >
                <span className="pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#C5A059] shrink-0 transition-transform duration-300 ${
                    openIdx === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIdx === idx && (
                <div className="px-5 pb-5 text-[#2D241E]/80 text-xs sm:text-sm leading-relaxed border-t border-[#E8E2D9] pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
