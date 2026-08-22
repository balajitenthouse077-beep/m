import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, Sparkles, MapPin, Tent } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Quote Calculator', href: '#calculator' },
    { name: 'Packages', href: '#packages' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Notification Bar */}
      <div className="bg-[#231B16] text-[#E8E2D9] text-xs py-1.5 px-4 hidden sm:block border-b border-[#C5A059]/25">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center space-x-1.5 text-[#C5A059] font-medium">
              <MapPin className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.address}</span>
            </span>
            <span className="hidden md:inline-block text-[#C5A059]/40">|</span>
            <span className="hidden md:inline-block text-[#E8E2D9]/90">
              {BUSINESS_INFO.workingHours}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href={`tel:${BUSINESS_INFO.phonePrimary}`}
              className="hover:text-[#C5A059] transition-colors flex items-center space-x-1 font-semibold"
            >
              <Phone className="w-3 h-3 text-[#C5A059]" />
              <span>{BUSINESS_INFO.phonePrimary}</span>
            </a>
            <a 
              href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House,%20I%20want%20to%20inquire%20about%20event%20decorations.`} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-medium flex items-center space-x-1"
            >
              <MessageSquare className="w-3 h-3" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#2D241E]/95 backdrop-blur-md shadow-xl py-3 border-b border-[#C5A059]/30' 
            : 'bg-[#2D241E]/90 backdrop-blur-sm py-4 border-b border-[#C5A059]/20'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Name */}
          <a href="#home" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl royal-red-gradient p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#1A130E] rounded-[10px] flex items-center justify-center border border-[#C5A059]/50">
                <Tent className="w-6 h-6 text-[#C5A059]" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-royal text-xl sm:text-2xl font-extrabold text-[#FDFBF7] tracking-wide">
                BALAJI <span className="gold-gradient-text">TENT HOUSE</span>
              </span>
              <span className="text-[10px] sm:text-xs text-[#C5A059]/90 font-medium tracking-wider uppercase -mt-1">
                Jaipur Event & Wedding Decorators
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#E8E2D9] hover:text-[#C5A059] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C5A059] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center space-x-3">
            <a
              href={`tel:${BUSINESS_INFO.phonePrimary}`}
              className="p-2.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059]/20 transition-all"
              title="Call Balaji Tent House"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={onOpenBooking}
              className="royal-red-gradient text-white px-5 py-2.5 rounded-full text-xs font-semibold shadow-md hover:opacity-95 transition-all flex items-center space-x-2 border border-[#C5A059]/40 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#E8D3A7]" />
              <span>Book Event</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenBooking}
              className="sm:hidden royal-red-gradient text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-sm"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#E8E2D9] hover:text-[#C5A059] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#2D241E] border-b border-[#C5A059]/20 px-4 pt-3 pb-6 space-y-3 mt-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-[#E8E2D9] hover:text-[#C5A059] text-base font-medium py-2 border-b border-[#3D322B]"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-2 flex flex-col space-y-2">
              <a
                href={`tel:${BUSINESS_INFO.phonePrimary}`}
                className="flex items-center justify-center space-x-2 bg-[#231B16] text-[#C5A059] py-2.5 rounded-xl border border-[#C5A059]/30 text-sm font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Call {BUSINESS_INFO.phonePrimary}</span>
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House,%20I%20want%20to%20inquire%20about%20event%20decorations.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 bg-emerald-900/30 text-emerald-400 py-2.5 rounded-xl border border-emerald-500/30 text-sm font-semibold"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
