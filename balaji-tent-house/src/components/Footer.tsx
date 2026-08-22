import React from 'react';
import { Phone, MessageSquare, MapPin, Mail, Tent, ChevronUp, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A130E] text-[#E8E2D9] border-t border-[#C5A059]/30 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#3D322B]">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl royal-red-gradient p-0.5 shadow-md">
                <div className="w-full h-full bg-[#1A130E] rounded-[10px] flex items-center justify-center border border-[#C5A059]/40">
                  <Tent className="w-5 h-5 text-[#C5A059]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-royal text-xl font-extrabold text-[#FDFBF7] tracking-wide">
                  BALAJI <span className="gold-gradient-text">TENT HOUSE</span>
                </span>
                <span className="text-[10px] text-[#C5A059] font-medium tracking-wider uppercase -mt-1">
                  Jaipur Event Decorators
                </span>
              </div>
            </div>

            <p className="text-[#E8E2D9]/80 text-xs leading-relaxed">
              Making your special events unforgettable with royal wedding mandaps, waterproof tents, ambient stage lighting, VIP seating, and complete event management in Jaipur.
            </p>

            <div className="flex items-center space-x-2 text-xs text-[#E8D3A7] font-semibold bg-[#C5A059]/15 p-2 rounded-lg border border-[#C5A059]/30 w-fit">
              <Star className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
              <span>15+ Years Serving Jaipur & Rajasthan</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-royal text-[#FDFBF7] text-base font-bold mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E8E2D9]/80">
              <li>
                <a href="#home" className="hover:text-[#C5A059] transition-colors">Home & Overview</a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C5A059] transition-colors">Wedding Tents & Mandap Decor</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#C5A059] transition-colors">Instant Quote Calculator</a>
              </li>
              <li>
                <a href="#packages" className="hover:text-[#C5A059] transition-colors">Wedding Decor Packages</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#C5A059] transition-colors">Photo Gallery & Portfolio</a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C5A059] transition-colors">Client Testimonials</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C5A059] transition-colors">Contact Us & Location</a>
              </li>
            </ul>
          </div>

          {/* Services Offered */}
          <div>
            <h4 className="font-royal text-[#FDFBF7] text-base font-bold mb-4">
              Our Core Services
            </h4>
            <ul className="space-y-2.5 text-xs text-[#E8E2D9]/80">
              <li>Royal Waterproof Wedding Pandals</li>
              <li>Theme Mandaps & Varmala Stage</li>
              <li>Crystal Chandeliers & Sharpy Lighting</li>
              <li>VIP Velvet Sofa & Round Banquet Setup</li>
              <li>Haldi & Sangeet Floral Arrangements</li>
              <li>JBL Concert Sound & DJ Consoles</li>
              <li>Catering Counters & Live Cooking Stalls</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3 text-xs">
            <h4 className="font-royal text-[#FDFBF7] text-base font-bold mb-4">
              Bhakrota, Jaipur Office
            </h4>

            <div className="flex items-start space-x-2 text-[#E8E2D9]">
              <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
              <span>{BUSINESS_INFO.address}</span>
            </div>

            <div className="flex items-center space-x-2 text-[#E8E2D9]">
              <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
              <a href={`tel:${BUSINESS_INFO.phonePrimary}`} className="hover:text-[#C5A059] font-bold">
                {BUSINESS_INFO.phonePrimary}
              </a>
            </div>

            <div className="flex items-center space-x-2 text-[#E8E2D9]">
              <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
              <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-[#C5A059]">
                {BUSINESS_INFO.email}
              </a>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center space-x-2 shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom copyright & Back-to-top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#E8E2D9]/60 gap-4">
          <p>© {new Date().getFullYear()} Balaji Tent House. All Rights Reserved. Event & Wedding Decorators in Jaipur.</p>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-[#2D241E] border border-[#3D322B] text-[#E8E2D9] hover:text-[#C5A059] hover:border-[#C5A059]/40 transition-all flex items-center space-x-1 cursor-pointer"
            title="Back to Top"
          >
            <ChevronUp className="w-4 h-4" />
            <span className="text-[11px] font-medium">Top</span>
          </button>
        </div>
      </div>

      {/* Floating Call & WhatsApp Action Bar on Mobile */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col space-y-3">
        <a
          href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House,%20I%20am%20looking%20for%20event%20decorations.`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-700 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-white/20"
          title="WhatsApp Direct Chat"
        >
          <MessageSquare className="w-6 h-6 fill-white text-emerald-700" />
        </a>

        <a
          href={`tel:${BUSINESS_INFO.phonePrimary}`}
          className="bg-[#C5A059] text-[#1A130E] p-3.5 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-white/20"
          title="Direct Phone Call"
        >
          <Phone className="w-6 h-6 fill-[#1A130E] text-[#1A130E]" />
        </a>
      </div>
    </footer>
  );
};
