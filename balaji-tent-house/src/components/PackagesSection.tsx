import React from 'react';
import { PACKAGES_DATA, BUSINESS_INFO } from '../data/businessData';
import { Check, Sparkles, Star, Users, MessageSquare } from 'lucide-react';

interface PackagesSectionProps {
  onSelectPackageForBooking: (packageName: string) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ onSelectPackageForBooking }) => {
  return (
    <section id="packages" className="py-20 bg-[#F5F2ED] text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#8E2424] font-semibold text-xs sm:text-sm tracking-widest uppercase mb-2 block">
            Pre-Bundled Event Offers
          </span>
          <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#2D241E] mb-4">
            Curated Wedding <span className="gold-gradient-text">Packages</span>
          </h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6" />
          <p className="text-[#2D241E]/80 text-sm sm:text-base">
            Choose from our all-inclusive decor packages tailored for grand Rajasthani weddings, sangeet ceremonies, and receptions in Jaipur.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PACKAGES_DATA.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative border ${
                pkg.popular
                  ? 'border-[#C5A059] shadow-2xl md:-translate-y-2'
                  : 'border-[#E8E2D9] hover:border-[#C5A059]/60'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#8E2424] text-white font-bold text-xs px-4 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                  <span>Most Chosen Package</span>
                </div>
              )}

              <div>
                <div className="mb-6">
                  <span className="text-xs font-bold text-[#8E2424] uppercase tracking-widest block mb-1">
                    {pkg.badge}
                  </span>
                  <h3 className="font-royal text-2xl font-bold text-[#2D241E] mb-2">
                    {pkg.title}
                  </h3>
                  <p className="text-[#2D241E]/70 text-xs leading-relaxed mb-4">
                    {pkg.subtitle}
                  </p>

                  <div className="flex items-baseline space-x-2 my-4 p-4 rounded-xl bg-[#FAF9F6] border border-[#E8E2D9]">
                    <span className="font-royal text-3xl font-extrabold text-[#8E2424]">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#2D241E]/60 font-medium">/{pkg.priceUnit}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-xs font-semibold text-[#2D241E] mb-6 bg-[#C5A059]/15 p-2.5 rounded-lg border border-[#C5A059]/30">
                    <Users className="w-4 h-4 text-[#8E2424]" />
                    <span>Capacity: {pkg.guestCapacity}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <span className="text-xs font-bold text-[#2D241E] uppercase tracking-wider block mb-2">
                    Package Inclusions:
                  </span>
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5 text-xs text-[#2D241E]/80">
                      <div className="w-4 h-4 rounded-full bg-[#8E2424]/10 text-[#8E2424] flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-[#E8E2D9] space-y-2">
                <button
                  onClick={() => onSelectPackageForBooking(pkg.title)}
                  className={`w-full font-bold py-3 px-4 rounded-xl text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 cursor-pointer ${
                    pkg.popular
                      ? 'royal-red-gradient text-white shadow-lg hover:opacity-95 border border-[#C5A059]/40'
                      : 'bg-[#C5A059] hover:bg-[#B38F48] text-[#1A130E] shadow-md'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Select {pkg.title.split(' ')[0]} Package</span>
                </button>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House,%20I%20want%20to%20book%20the%20${encodeURIComponent(pkg.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center text-xs text-[#2D241E]/60 hover:text-[#8E2424] py-1.5 block transition-colors"
                >
                  Inquire via WhatsApp →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
