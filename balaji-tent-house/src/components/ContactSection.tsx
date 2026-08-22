import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, CheckCircle2, Sparkles, Calendar, Users } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessData';
import { BookingForm } from '../types';

interface ContactSectionProps {
  prefilledSummary?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ prefilledSummary }) => {
  const [formData, setFormData] = useState<BookingForm>({
    fullName: '',
    phone: '',
    email: '',
    eventType: 'Wedding Ceremony',
    eventDate: '',
    eventLocation: 'Bhakrota, Jaipur',
    expectedGuests: '300-500 Guests',
    additionalNotes: prefilledSummary || '',
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledSummary) {
      setFormData((prev) => ({
        ...prev,
        additionalNotes: prefilledSummary,
      }));
    }
  }, [prefilledSummary]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const text = `Hello Balaji Tent House! I want to submit an event booking inquiry:
*Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Event Type:* ${formData.eventType}
*Event Date:* ${formData.eventDate || 'TBD'}
*Location:* ${formData.eventLocation}
*Guests:* ${formData.expectedGuests}
*Details:* ${formData.additionalNotes || 'N/A'}`;
    
    window.open(`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-[#FAF9F6] text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#8E2424] font-semibold text-xs sm:text-sm tracking-widest uppercase mb-2 block">
            Get In Touch With Us
          </span>
          <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#2D241E] mb-4">
            Find Us & <span className="gold-gradient-text">Book Your Event</span>
          </h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6" />
          <p className="text-[#2D241E]/80 text-sm sm:text-base">
            Reach out to Balaji Tent House today for a customized quotation, venue site visit, or event date reservation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details & Map (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 space-y-6 shadow-md">
              <h3 className="font-royal text-xl font-bold text-[#2D241E] mb-4">
                Contact Information
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#8E2424] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#2D241E]/60 text-[11px] block uppercase font-medium">Direct Phone Call</span>
                    <a
                      href={`tel:${BUSINESS_INFO.phonePrimary}`}
                      className="font-bold text-[#2D241E] hover:text-[#8E2424] text-base transition-colors"
                    >
                      {BUSINESS_INFO.phonePrimary}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#2D241E]/60 text-[11px] block uppercase font-medium">WhatsApp Booking</span>
                    <a
                      href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House,%20I%20want%20to%20book%20an%20event.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-emerald-700 hover:underline text-sm"
                    >
                      Chat on WhatsApp (+91 70141 40382)
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-amber-500/15 border border-amber-500/30 text-[#8E2424] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#2D241E]/60 text-[11px] block uppercase font-medium">Official Email</span>
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="font-medium text-[#2D241E] hover:text-[#8E2424] transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#8E2424] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#2D241E]/60 text-[11px] block uppercase font-medium">Office & Warehouse Address</span>
                    <span className="text-[#2D241E] font-medium leading-relaxed">
                      {BUSINESS_INFO.address}
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="p-2.5 rounded-xl bg-[#C5A059]/15 border border-[#C5A059]/30 text-[#8E2424] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[#2D241E]/60 text-[11px] block uppercase font-medium">Working Hours</span>
                    <span className="text-[#2D241E] font-medium">
                      {BUSINESS_INFO.workingHours}
                    </span>
                  </div>
                </div>
              </div>

              {/* Call to Action Buttons */}
              <div className="pt-4 border-t border-[#E8E2D9] flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phonePrimary}`}
                  className="flex-1 bg-[#C5A059] hover:bg-[#B38F48] text-[#1A130E] font-bold py-3 rounded-xl text-xs text-center shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.phoneRaw}?text=Hello%20Balaji%20Tent%20House`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl text-xs text-center shadow-md transition-all flex items-center justify-center space-x-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="bg-white border border-[#E8E2D9] rounded-2xl p-2 h-72 shadow-md overflow-hidden">
              <iframe
                src={BUSINESS_INFO.googleMapsEmbed}
                title="Balaji Tent House Location Map"
                className="w-full h-full rounded-xl border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Interactive Booking Form (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-[#E8E2D9] rounded-2xl p-6 sm:p-8 shadow-md">
            <h3 className="font-royal text-2xl font-extrabold text-[#2D241E] mb-2">
              Event <span className="gold-gradient-text">Booking Form</span>
            </h3>
            <p className="text-[#2D241E]/70 text-xs sm:text-sm mb-6">
              Fill in your event details below to receive a direct call back and price quotation from our lead event decorator.
            </p>

            {submitted ? (
              <div className="p-8 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center space-y-4">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-royal text-2xl font-bold text-[#2D241E]">Inquiry Received!</h4>
                <p className="text-[#2D241E]/80 text-xs sm:text-sm max-w-md mx-auto">
                  Thank you, <span className="text-[#8E2424] font-bold">{formData.fullName}</span>. Our team at Balaji Tent House will call you shortly at <span className="text-[#8E2424] font-bold">{formData.phone}</span> to discuss your event arrangements.
                </p>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppSend}
                    className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-600 text-white font-bold py-2.5 px-6 rounded-xl text-xs flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send details to WhatsApp</span>
                  </button>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full sm:w-auto bg-[#F5F2ED] text-[#2D241E] font-semibold py-2.5 px-6 rounded-xl text-xs border border-[#E8E2D9] cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#2D241E] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2D241E] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98290 XXXXX"
                      className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#2D241E] mb-1">
                      Event Type
                    </label>
                    <select
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                    >
                      <option value="Wedding Ceremony">Grand Wedding / Shadi</option>
                      <option value="Reception Function">Reception Night</option>
                      <option value="Sangeet & Haldi">Haldi & Sangeet Ceremony</option>
                      <option value="Ring Ceremony">Ring Ceremony / Engagement</option>
                      <option value="Birthday & Anniversary">Birthday / Anniversary Party</option>
                      <option value="Corporate / Cultural">Corporate & Cultural Event</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2D241E] mb-1 flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5 text-[#8E2424]" />
                      <span>Preferred Event Date</span>
                    </label>
                    <input
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#2D241E] mb-1">
                      Event Venue / Location
                    </label>
                    <input
                      type="text"
                      value={formData.eventLocation}
                      onChange={(e) => setFormData({ ...formData, eventLocation: e.target.value })}
                      placeholder="e.g. Bhakrota, Vaishali Nagar, Jaipur"
                      className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#2D241E] mb-1 flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-[#8E2424]" />
                      <span>Estimated Guests</span>
                    </label>
                    <select
                      value={formData.expectedGuests}
                      onChange={(e) => setFormData({ ...formData, expectedGuests: e.target.value })}
                      className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                    >
                      <option value="100-250 Guests">100 - 250 Guests</option>
                      <option value="300-500 Guests">300 - 500 Guests</option>
                      <option value="600-1000 Guests">600 - 1,000 Guests</option>
                      <option value="1000+ Guests">1,000+ Royal Capacity</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#2D241E] mb-1">
                    Specific Requirements or Selected Estimate Summary
                  </label>
                  <textarea
                    rows={3}
                    value={formData.additionalNotes}
                    onChange={(e) => setFormData({ ...formData, additionalNotes: e.target.value })}
                    placeholder="Mention any specific mandap theme, floral preferences, or tenting requirements..."
                    className="w-full bg-[#FAF9F6] border border-[#E8E2D9] rounded-xl p-3 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full royal-red-gradient text-white font-bold py-3.5 px-6 rounded-xl text-sm shadow-lg hover:opacity-95 transition-all flex items-center justify-center space-x-2 border border-[#C5A059]/30 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E8D3A7]" />
                  <span>Submit Booking Request</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
