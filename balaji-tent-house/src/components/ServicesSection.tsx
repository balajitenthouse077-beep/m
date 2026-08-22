import React, { useState } from 'react';
import { Tent, Sparkles, Lightbulb, Armchair, Music, Sun, ArrowRight, CheckCircle2, X, Phone, MessageSquare } from 'lucide-react';
import { SERVICES_DATA, BUSINESS_INFO } from '../data/businessData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForQuote }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Tent': return <Tent className="w-6 h-6 text-[#C5A059]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#C5A059]" />;
      case 'Lightbulb': return <Lightbulb className="w-6 h-6 text-[#C5A059]" />;
      case 'Armchair': return <Armchair className="w-6 h-6 text-[#C5A059]" />;
      case 'Music': return <Music className="w-6 h-6 text-[#C5A059]" />;
      case 'Sun': return <Sun className="w-6 h-6 text-[#C5A059]" />;
      default: return <Tent className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section id="services" className="py-20 bg-[#F5F2ED] text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#8E2424] font-semibold text-xs sm:text-sm tracking-widest uppercase mb-2 block">
            End-To-End Event Decor & Management
          </span>
          <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#2D241E] mb-4">
            Our Premium <span className="gold-gradient-text">Event Services</span>
          </h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6" />
          <p className="text-[#2D241E]/80 text-sm sm:text-base">
            From majestic wedding pandals and royal mandaps to state-of-the-art night lighting and VIP furniture, Balaji Tent House turns your vision into reality.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-[#E8E2D9] rounded-2xl overflow-hidden shadow-md hover:border-[#C5A059] transition-all duration-300 flex flex-col group"
            >
              {/* Image & Badge */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D241E]/80 via-transparent to-transparent" />
                {service.badge && (
                  <span className="absolute top-3 right-3 bg-[#8E2424] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {service.badge}
                  </span>
                )}
                <div className="absolute bottom-3 left-3 flex items-center space-x-2 bg-[#FDFBF7] border border-[#C5A059]/40 p-2 rounded-xl shadow-md">
                  {getIcon(service.iconName)}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-royal text-xl font-bold text-[#2D241E] mb-2 group-hover:text-[#8E2424] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#2D241E]/70 text-xs sm:text-sm mb-4 line-clamp-2">
                    {service.subtitle}
                  </p>

                  <ul className="space-y-2 mb-6 text-xs text-[#2D241E]/90">
                    {service.fullDetails.slice(0, 3).map((detail, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8E2424] shrink-0 mt-0.5" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E8E2D9] flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-[#2D241E]/60 uppercase tracking-wider block">Starting From</span>
                    <span className="text-base font-bold text-[#8E2424]">{service.priceStarting}</span>
                  </div>

                  <button
                    onClick={() => setSelectedService(service)}
                    className="bg-[#C5A059]/15 hover:bg-[#C5A059] text-[#2D241E] hover:text-white border border-[#C5A059]/40 font-semibold px-4 py-2 rounded-xl text-xs transition-all flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D241E]/80 backdrop-blur-md">
          <div className="bg-[#FDFBF7] border border-[#C5A059]/50 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative text-[#2D241E]">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 text-[#2D241E] hover:text-[#8E2424] bg-white p-2 rounded-full border border-[#E8E2D9] z-10 shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-60">
              <img
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2D241E] via-[#2D241E]/40 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="bg-[#8E2424] text-white font-bold text-xs px-2.5 py-0.5 rounded-full inline-block mb-2 shadow-md">
                  {selectedService.badge || 'Service Package'}
                </span>
                <h3 className="font-royal text-2xl font-extrabold text-white">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <p className="text-[#2D241E]/80 text-sm leading-relaxed">
                {selectedService.description}
              </p>

              <div>
                <h4 className="text-xs font-bold text-[#8E2424] uppercase tracking-wider mb-3">
                  Key Inclusions & Setup Specifications:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.fullDetails.map((item, index) => (
                    <div key={index} className="flex items-start space-x-2 bg-white p-3 rounded-xl border border-[#E8E2D9] text-xs text-[#2D241E]">
                      <CheckCircle2 className="w-4 h-4 text-[#8E2424] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#C5A059]/40 flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#2D241E]/70 block">Starting Price Estimate</span>
                  <span className="font-royal text-2xl font-bold text-[#8E2424]">{selectedService.priceStarting}</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      const serviceTitle = selectedService.title;
                      setSelectedService(null);
                      onSelectServiceForQuote(serviceTitle);
                    }}
                    className="royal-red-gradient text-white font-bold px-4 py-2.5 rounded-xl text-xs hover:opacity-90 shadow-md cursor-pointer"
                  >
                    Request Quote
                  </button>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House,%20I%20am%20interested%20in%20${encodeURIComponent(selectedService.title)}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 text-white font-bold px-3 py-2.5 rounded-xl text-xs flex items-center space-x-1"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
