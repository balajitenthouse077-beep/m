import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { QuotationCalculator } from './components/QuotationCalculator';
import { PackagesSection } from './components/PackagesSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [prefilledBookingNotes, setPrefilledBookingNotes] = useState<string>('');

  const scrollToContact = (summary?: string) => {
    if (summary) {
      setPrefilledBookingNotes(summary);
    }
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D241E] selection:bg-[#C5A059] selection:text-[#1A130E]">
      {/* Sticky Header */}
      <Header onOpenBooking={() => scrollToContact()} />

      {/* Main Content Sections */}
      <main>
        <HeroSection onOpenBooking={() => scrollToContact()} />
        <ServicesSection onSelectServiceForQuote={(serviceTitle) => scrollToContact(`Inquiring for: ${serviceTitle}`)} />
        <QuotationCalculator onApplyQuoteToBooking={(quoteSummary) => scrollToContact(quoteSummary)} />
        <PackagesSection onSelectPackageForBooking={(pkgTitle) => scrollToContact(`Interested in Package: ${pkgTitle}`)} />
        <GallerySection />
        <TestimonialsSection />
        <FAQSection />
        <ContactSection prefilledSummary={prefilledBookingNotes} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
