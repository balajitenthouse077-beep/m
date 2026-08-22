import React, { useState, useMemo } from 'react';
import { Calculator, Sparkles, MessageSquare, Check, Users, Tent, Lightbulb, Armchair, Music, HelpCircle } from 'lucide-react';
import { QuoteInputs, QuoteResult } from '../types';
import { BUSINESS_INFO } from '../data/businessData';

interface QuotationCalculatorProps {
  onApplyQuoteToBooking: (summaryText: string) => void;
}

export const QuotationCalculator: React.FC<QuotationCalculatorProps> = ({ onApplyQuoteToBooking }) => {
  const [inputs, setInputs] = useState<QuoteInputs>({
    eventType: 'wedding',
    guestCount: 400,
    tentType: 'royal_velvet',
    stageDecor: 'royal_mandap',
    lightingLevel: 'chandelier_sharpy',
    seatingOption: 'vip_sofa_lounge',
    soundSystem: 'jbl_concert_line_array',
    includeCateringSetup: true,
  });

  // Calculate dynamic price breakdown
  const quoteResult: QuoteResult = useMemo(() => {
    let min = 0;
    let max = 0;
    const items: { item: string; costEstimate: string }[] = [];

    // Guest capacity multiplier factor
    const capacityFactor = inputs.guestCount / 300;

    // 1. Tent Type
    if (inputs.tentType === 'standard_waterproof') {
      const base = Math.round(25000 * Math.max(0.8, capacityFactor));
      min += base;
      max += base + 8000;
      items.push({ item: 'Standard Waterproof Pandal Tent', costEstimate: `₹${base.toLocaleString('en-IN')}` });
    } else if (inputs.tentType === 'royal_velvet') {
      const base = Math.round(45000 * Math.max(0.9, capacityFactor));
      min += base;
      max += base + 15000;
      items.push({ item: 'Royal Velvet Ceiling & Silk Drapery Tent', costEstimate: `₹${base.toLocaleString('en-IN')}` });
    } else {
      const base = Math.round(85000 * Math.max(1.0, capacityFactor));
      min += base;
      max += base + 25000;
      items.push({ item: 'German Hangar Heavy All-Weather Structure', costEstimate: `₹${base.toLocaleString('en-IN')}` });
    }

    // 2. Stage & Mandap Decor
    if (inputs.stageDecor === 'classic_floral') {
      min += 15000;
      max += 20000;
      items.push({ item: 'Classic Seasonal Floral Mandap & Stage', costEstimate: '₹15,000' });
    } else if (inputs.stageDecor === 'royal_mandap') {
      min += 32000;
      max += 42000;
      items.push({ item: 'Royal Rajasthani Mandap & Revolving Stage', costEstimate: '₹32,000' });
    } else {
      min += 55000;
      max += 75000;
      items.push({ item: 'Palace Jharokha Canopy & Hydraulic Entry', costEstimate: '₹55,000' });
    }

    // 3. Lighting Level
    if (inputs.lightingLevel === 'ambient_fairy') {
      min += 10000;
      max += 14000;
      items.push({ item: 'Ambient Fairy Light Canopy & LED Spots', costEstimate: '₹10,000' });
    } else if (inputs.lightingLevel === 'chandelier_sharpy') {
      min += 22000;
      max += 30000;
      items.push({ item: 'Crystal Chandeliers & Sharpy Beam Lighting', costEstimate: '₹22,000' });
    } else {
      min += 45000;
      max += 60000;
      items.push({ item: 'Full LED Video Wall + Laser Show Production', costEstimate: '₹45,000' });
    }

    // 4. Seating & Furniture
    const seatingCostPerGuest = inputs.seatingOption === 'standard_banquet' ? 50 : 120;
    const seatingTotal = Math.round(inputs.guestCount * seatingCostPerGuest);
    min += seatingTotal;
    max += Math.round(seatingTotal * 1.2);
    items.push({ 
      item: `${inputs.seatingOption === 'standard_banquet' ? 'Banquet Cushion Chairs' : 'VIP Leather Sofa Lounge + Round Tables'} (${inputs.guestCount} Guests)`, 
      costEstimate: `₹${seatingTotal.toLocaleString('en-IN')}` 
    });

    // 5. Sound & DJ
    if (inputs.soundSystem === 'party_speakers') {
      min += 8000;
      max += 12000;
      items.push({ item: 'Standard Party Audio & Wireless Mics', costEstimate: '₹8,000' });
    } else {
      min += 22000;
      max += 30000;
      items.push({ item: 'JBL Line Array Sound + DJ Truss Console', costEstimate: '₹22,000' });
    }

    // 6. Catering Counter Infrastructure
    if (inputs.includeCateringSetup) {
      const cateringSetupCost = Math.round(12000 + (inputs.guestCount * 15));
      min += cateringSetupCost;
      max += cateringSetupCost + 5000;
      items.push({ item: 'Buffet Counter Setup, Live Stalls & Utensil Infrastructure', costEstimate: `₹${cateringSetupCost.toLocaleString('en-IN')}` });
    }

    return {
      minEstimate: min,
      maxEstimate: max,
      itemizedBreakdown: items,
    };
  }, [inputs]);

  const generateWhatsAppMessage = () => {
    const text = `Hello Balaji Tent House! I calculated a quote on your website:
*Event Type:* ${inputs.eventType.toUpperCase()}
*Guest Count:* ${inputs.guestCount} Guests
*Tent:* ${inputs.tentType}
*Stage/Mandap:* ${inputs.stageDecor}
*Lighting:* ${inputs.lightingLevel}
*Seating:* ${inputs.seatingOption}
*Estimated Budget:* ₹${quoteResult.minEstimate.toLocaleString('en-IN')} - ₹${quoteResult.maxEstimate.toLocaleString('en-IN')}

Please check availability for my date!`;
    return encodeURIComponent(text);
  };

  const getSummaryForBooking = () => {
    return `${inputs.eventType.toUpperCase()} for ${inputs.guestCount} Guests (Estimated Quote: ₹${quoteResult.minEstimate.toLocaleString('en-IN')} - ₹${quoteResult.maxEstimate.toLocaleString('en-IN')})`;
  };

  return (
    <section id="calculator" className="py-20 bg-[#2D241E] text-[#FDFBF7] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-[#C5A059]/15 border border-[#C5A059]/40 px-3 py-1 rounded-full text-[#E8D3A7] text-xs font-semibold mb-3">
            <Calculator className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Instant Estimator Tool</span>
          </div>
          <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#FDFBF7] mb-4">
            Event Cost <span className="gold-gradient-text">Calculator</span>
          </h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6" />
          <p className="text-[#E8E2D9] text-sm sm:text-base">
            Select your event requirements below to get a real-time price estimate customized for your guest count and decor style in Jaipur.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 bg-[#1A130E] border border-[#C5A059]/30 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
            {/* 1. Event Type */}
            <div>
              <label className="block text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-3">
                1. Select Event Type
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'wedding', label: 'Wedding / Shadi' },
                  { id: 'reception', label: 'Reception Party' },
                  { id: 'sangeet_haldi', label: 'Haldi & Sangeet' },
                  { id: 'birthday', label: 'Birthday / Party' },
                  { id: 'corporate', label: 'Corporate Event' },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setInputs({ ...inputs, eventType: type.id as any })}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                      inputs.eventType === type.id
                        ? 'bg-[#C5A059] text-[#1A130E] border-[#E8D3A7] shadow-md font-bold'
                        : 'bg-[#2D241E] text-[#E8E2D9] border-[#3D322B] hover:border-[#C5A059]/50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Guest Count Slider */}
            <div className="bg-[#2D241E] p-4 rounded-xl border border-[#3D322B]">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-[#C5A059] uppercase tracking-wider flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>2. Expected Guest Capacity</span>
                </label>
                <span className="text-lg font-bold text-[#E8D3A7] bg-[#C5A059]/15 px-3 py-1 rounded-lg border border-[#C5A059]/30">
                  {inputs.guestCount} Guests
                </span>
              </div>
              <input
                type="range"
                min="50"
                max="2500"
                step="50"
                value={inputs.guestCount}
                onChange={(e) => setInputs({ ...inputs, guestCount: parseInt(e.target.value) })}
                className="w-full h-2 bg-[#1A130E] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
              />
              <div className="flex justify-between text-[10px] text-[#E8E2D9]/60 mt-1 font-medium">
                <span>50 Guests</span>
                <span>500 Guests</span>
                <span>1,500 Guests</span>
                <span>2,500+ Guests</span>
              </div>
            </div>

            {/* 3. Tent & Structure */}
            <div>
              <label className="block text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center space-x-1">
                <Tent className="w-3.5 h-3.5" />
                <span>3. Tent & Pandal Structure</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'standard_waterproof', title: 'Standard Waterproof', desc: 'Heavy canvas pandal' },
                  { id: 'royal_velvet', title: 'Royal Velvet & Silk', desc: 'Ceiling drapes & chandeliers' },
                  { id: 'german_hangar', title: 'German Hangar', desc: 'High-tech weatherproof dome' },
                ].map((tent) => (
                  <button
                    key={tent.id}
                    type="button"
                    onClick={() => setInputs({ ...inputs, tentType: tent.id as any })}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      inputs.tentType === tent.id
                        ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#E8D3A7] shadow-md'
                        : 'bg-[#2D241E] border-[#3D322B] text-[#E8E2D9]/70 hover:border-[#C5A059]/40'
                    }`}
                  >
                    <span className="block text-xs font-bold text-[#FDFBF7] mb-0.5">{tent.title}</span>
                    <span className="block text-[10px] text-[#E8E2D9]/70">{tent.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Stage & Mandap Decor */}
            <div>
              <label className="block text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>4. Stage & Mandap Decoration</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'classic_floral', title: 'Classic Floral Mandap', desc: 'Fresh seasonal flowers' },
                  { id: 'royal_mandap', title: 'Royal Rajasthani Mandap', desc: 'Carved pillars & revolving stage' },
                  { id: 'theme_canopy', title: 'Palace Jharokha Theme', desc: 'Custom couple entrance canopy' },
                ].map((stage) => (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setInputs({ ...inputs, stageDecor: stage.id as any })}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      inputs.stageDecor === stage.id
                        ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#E8D3A7] shadow-md'
                        : 'bg-[#2D241E] border-[#3D322B] text-[#E8E2D9]/70 hover:border-[#C5A059]/40'
                    }`}
                  >
                    <span className="block text-xs font-bold text-[#FDFBF7] mb-0.5">{stage.title}</span>
                    <span className="block text-[10px] text-[#E8E2D9]/70">{stage.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Lighting & Ambiance */}
            <div>
              <label className="block text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center space-x-1">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>5. Lighting Setup</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'ambient_fairy', title: 'Ambient Fairy Lights', desc: 'Fairy canopy & LED spots' },
                  { id: 'chandelier_sharpy', title: 'Chandeliers & Sharpies', desc: 'Beam lights & chandeliers' },
                  { id: 'full_laser_led', title: 'LED Wall & Lasers', desc: 'High-res screen & laser show' },
                ].map((light) => (
                  <button
                    key={light.id}
                    type="button"
                    onClick={() => setInputs({ ...inputs, lightingLevel: light.id as any })}
                    className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                      inputs.lightingLevel === light.id
                        ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#E8D3A7] shadow-md'
                        : 'bg-[#2D241E] border-[#3D322B] text-[#E8E2D9]/70 hover:border-[#C5A059]/40'
                    }`}
                  >
                    <span className="block text-xs font-bold text-[#FDFBF7] mb-0.5">{light.title}</span>
                    <span className="block text-[10px] text-[#E8E2D9]/70">{light.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Seating & Sound Toggle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <Armchair className="w-3.5 h-3.5" />
                  <span>Seating Arrangement</span>
                </label>
                <select
                  value={inputs.seatingOption}
                  onChange={(e) => setInputs({ ...inputs, seatingOption: e.target.value as any })}
                  className="w-full bg-[#2D241E] border border-[#3D322B] text-xs text-[#FDFBF7] rounded-xl p-2.5 focus:border-[#C5A059] focus:outline-none"
                >
                  <option value="standard_banquet">Standard Banquet Chairs with Covers</option>
                  <option value="vip_sofa_lounge">VIP Leather Sofa Lounge + Round Tables</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-2 flex items-center space-x-1">
                  <Music className="w-3.5 h-3.5" />
                  <span>Sound & DJ System</span>
                </label>
                <select
                  value={inputs.soundSystem}
                  onChange={(e) => setInputs({ ...inputs, soundSystem: e.target.value as any })}
                  className="w-full bg-[#2D241E] border border-[#3D322B] text-xs text-[#FDFBF7] rounded-xl p-2.5 focus:border-[#C5A059] focus:outline-none"
                >
                  <option value="party_speakers">Party Audio & Mics (₹8,000)</option>
                  <option value="jbl_concert_line_array">JBL Line Array + DJ Truss Console (₹22,000)</option>
                </select>
              </div>
            </div>

            {/* Catering Toggle */}
            <div className="pt-2">
              <label className="flex items-center space-x-3 cursor-pointer p-3 bg-[#2D241E] rounded-xl border border-[#3D322B]">
                <input
                  type="checkbox"
                  checked={inputs.includeCateringSetup}
                  onChange={(e) => setInputs({ ...inputs, includeCateringSetup: e.target.checked })}
                  className="w-4 h-4 accent-[#C5A059] rounded cursor-pointer"
                />
                <span className="text-xs text-[#E8E2D9] font-medium">
                  Include Buffet Dining Counters & Live Cooking Stalls Setup
                </span>
              </label>
            </div>
          </div>

          {/* Estimate Display Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#1A130E] border border-[#C5A059]/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/10 rounded-full blur-2xl pointer-events-none" />

              <div className="text-center pb-6 border-b border-[#3D322B]">
                <span className="text-[11px] font-bold text-[#C5A059] uppercase tracking-widest block mb-1">
                  Estimated Price Range
                </span>
                <div className="font-royal text-3xl sm:text-4xl font-extrabold text-[#FDFBF7] my-2 gold-gradient-text">
                  ₹{quoteResult.minEstimate.toLocaleString('en-IN')} - ₹{quoteResult.maxEstimate.toLocaleString('en-IN')}
                </div>
                <span className="text-xs text-[#E8E2D9]/70">
                  Approx. total cost for {inputs.guestCount} guests
                </span>
              </div>

              {/* Itemized Breakdown */}
              <div className="py-6 space-y-3">
                <span className="text-xs font-bold text-[#E8D3A7] uppercase tracking-wider block mb-2">
                  Itemized Cost Estimate:
                </span>
                {quoteResult.itemizedBreakdown.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs py-1.5 border-b border-[#3D322B]/60 text-[#E8E2D9]">
                    <span className="pr-2">{item.item}</span>
                    <span className="font-semibold text-[#C5A059] shrink-0">{item.costEstimate}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="pt-4 space-y-3">
                <button
                  onClick={() => onApplyQuoteToBooking(getSummaryForBooking())}
                  className="w-full royal-red-gradient text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-lg hover:opacity-95 transition-all flex items-center justify-center space-x-2 border border-[#C5A059]/40 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#E8D3A7]" />
                  <span>Reserve This Configuration</span>
                </button>

                <a
                  href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${generateWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Send Quote to WhatsApp</span>
                </a>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-[#2D241E] border border-[#3D322B] text-[11px] text-[#E8E2D9]/70 flex items-start space-x-2">
                <HelpCircle className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                <span>
                  Note: Actual quote may vary depending on exact venue distance, date seasonality, and additional floral customizations.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
