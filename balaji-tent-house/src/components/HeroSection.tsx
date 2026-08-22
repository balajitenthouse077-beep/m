import React from 'react';
import { Sparkles, Calculator, Phone, MessageSquare, ShieldCheck, Award, Users, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center overflow-hidden bg-[#1A130E]">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={BUSINESS_INFO.images.hero}
          alt="Balaji Tent House Royal Wedding Decor"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E] via-[#1A130E]/85 to-[#2D241E]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8E2424]/20 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
        {/* Monogram Badge */}
        <div className="inline-flex items-center space-x-2 bg-[#C5A059]/15 border border-[#C5A059]/40 backdrop-blur-md px-4 py-1.5 rounded-full text-[#E8D3A7] text-xs sm:text-sm font-semibold mb-6 shadow-lg">
          <Sparkles className="w-4 h-4 text-[#C5A059] animate-pulse" />
          <span>Premier Wedding & Event Decorators • Bhakrota, Jaipur</span>
          <Star className="w-3.5 h-3.5 text-[#C5A059] fill-[#C5A059]" />
        </div>

        {/* Hero Headline */}
        <h1 className="font-royal text-3xl sm:text-5xl md:text-6xl font-black text-[#FDFBF7] tracking-tight leading-tight mb-4">
          BALAJI <span className="gold-gradient-text">TENT HOUSE</span>
        </h1>

        <p className="font-royal text-lg sm:text-2xl text-[#E8D3A7] font-semibold mb-6 tracking-wide max-w-3xl mx-auto">
          Making Your Special Events Unforgettable with Royal Tents, Elegant Stage Decor & Ambient Illumination
        </p>

        <p className="text-[#E8E2D9] text-sm sm:text-base max-w-2xl mx-auto mb-8 font-light leading-relaxed">
          Specializing in grand wedding pandals, waterproof tents, floral mandaps, VIP seating lounges, concert sound, and complete event management in Jaipur.
        </p>

        {/* Feature Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 text-xs sm:text-sm text-[#E8E2D9]">
          <span className="bg-[#2D241E]/90 border border-[#C5A059]/30 px-3 py-1.5 rounded-lg backdrop-blur-sm flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>100% Waterproof Tents</span>
          </span>
          <span className="bg-[#2D241E]/90 border border-[#C5A059]/30 px-3 py-1.5 rounded-lg backdrop-blur-sm flex items-center space-x-1.5">
            <Award className="w-4 h-4 text-[#C5A059]" />
            <span>Custom Floral Mandap</span>
          </span>
          <span className="bg-[#2D241E]/90 border border-[#C5A059]/30 px-3 py-1.5 rounded-lg backdrop-blur-sm flex items-center space-x-1.5">
            <Users className="w-4 h-4 text-amber-300" />
            <span>100 to 3,000+ Guests</span>
          </span>
        </div>

        {/* Action CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#calculator"
            className="w-full sm:w-auto bg-[#C5A059] hover:bg-[#B38F48] text-[#1A130E] font-bold px-7 py-3.5 rounded-full text-sm sm:text-base shadow-xl transition-all flex items-center justify-center space-x-2 border border-[#E8D3A7]"
          >
            <Calculator className="w-5 h-5" />
            <span>Calculate Instant Quote</span>
          </a>

          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto royal-red-gradient hover:opacity-95 text-white font-bold px-7 py-3.5 rounded-full text-sm sm:text-base shadow-xl transition-all flex items-center justify-center space-x-2 border border-[#C5A059]/40 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-[#E8D3A7]" />
            <span>Book Your Event</span>
          </button>

          <a
            href={`tel:${BUSINESS_INFO.phonePrimary}`}
            className="w-full sm:w-auto bg-[#2D241E]/90 hover:bg-[#3D322B] text-[#FDFBF7] border border-[#C5A059]/30 px-6 py-3.5 rounded-full text-sm font-semibold transition-all flex items-center justify-center space-x-2"
          >
            <Phone className="w-4 h-4 text-[#C5A059]" />
            <span>Call {BUSINESS_INFO.phonePrimary}</span>
          </a>
        </div>

        {/* Key Metrics Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-[#C5A059]/20">
          <div className="p-3 rounded-xl bg-[#2D241E]/80 border border-[#C5A059]/25 backdrop-blur-sm">
            <span className="block font-royal text-2xl sm:text-3xl font-extrabold text-[#C5A059]">15+</span>
            <span className="text-xs text-[#E8E2D9]/80 font-medium">Years Experience</span>
          </div>
          <div className="p-3 rounded-xl bg-[#2D241E]/80 border border-[#C5A059]/25 backdrop-blur-sm">
            <span className="block font-royal text-2xl sm:text-3xl font-extrabold text-[#C5A059]">1,200+</span>
            <span className="text-xs text-[#E8E2D9]/80 font-medium">Events Decorated</span>
          </div>
          <div className="p-3 rounded-xl bg-[#2D241E]/80 border border-[#C5A059]/25 backdrop-blur-sm">
            <span className="block font-royal text-2xl sm:text-3xl font-extrabold text-[#C5A059]">100%</span>
            <span className="text-xs text-[#E8E2D9]/80 font-medium">Weatherproof Pandals</span>
          </div>
          <div className="p-3 rounded-xl bg-[#2D241E]/80 border border-[#C5A059]/25 backdrop-blur-sm">
            <span className="block font-royal text-2xl sm:text-3xl font-extrabold text-[#C5A059]">5.0 ★</span>
            <span className="text-xs text-[#E8E2D9]/80 font-medium">Customer Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};
