import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/businessData';
import { Testimonial } from '../types';
import { Star, Quote, CheckCircle, Plus, X, Send } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(TESTIMONIALS_DATA);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    eventType: '',
    location: 'Jaipur',
    rating: 5,
    comment: ''
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const item: Testimonial = {
      id: `t-user-${Date.now()}`,
      name: newReview.name,
      eventType: newReview.eventType || 'Event Customer',
      location: newReview.location || 'Jaipur',
      date: 'Just now',
      rating: newReview.rating,
      comment: newReview.comment,
      verified: true
    };

    setTestimonials([item, ...testimonials]);
    setSubmittedMessage(true);
    setTimeout(() => {
      setSubmittedMessage(false);
      setShowReviewModal(false);
      setNewReview({ name: '', eventType: '', location: 'Jaipur', rating: 5, comment: '' });
    }, 2000);
  };

  return (
    <section id="reviews" className="py-20 bg-[#FDFBF7] text-[#2D241E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#8E2424] font-semibold text-xs sm:text-sm tracking-widest uppercase mb-2 block">
              Client Feedback
            </span>
            <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#2D241E]">
              What Families Say About <span className="gold-gradient-text">Balaji Tent House</span>
            </h2>
            <div className="w-20 h-1 bg-[#C5A059] rounded-full mt-4" />
          </div>

          <button
            onClick={() => setShowReviewModal(true)}
            className="bg-[#C5A059] hover:bg-[#B38F48] text-[#1A130E] font-bold px-5 py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all flex items-center space-x-2 shrink-0 self-start md:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#E8E2D9] rounded-2xl p-6 relative flex flex-col justify-between shadow-md hover:border-[#C5A059] transition-all"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#C5A059]/20 pointer-events-none" />

              <div>
                {/* Rating Stars */}
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < t.rating ? 'text-[#C5A059] fill-[#C5A059]' : 'text-stone-300'
                      }`}
                    />
                  ))}
                </div>

                <p className="text-[#2D241E]/80 text-xs sm:text-sm leading-relaxed mb-6 italic">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8E2D9] flex items-center justify-between">
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h4 className="font-bold text-[#2D241E] text-sm">{t.name}</h4>
                    {t.verified && (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" title="Verified Customer" />
                    )}
                  </div>
                  <span className="text-[11px] text-[#8E2424] block">{t.eventType}</span>
                  <span className="text-[10px] text-[#2D241E]/60">{t.location} • {t.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D241E]/80 backdrop-blur-md">
          <div className="bg-[#FDFBF7] border border-[#C5A059]/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative text-[#2D241E]">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 text-[#2D241E]/60 hover:text-[#2D241E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-royal text-xl font-bold text-[#2D241E] mb-2">
              Leave a Review for <span className="gold-gradient-text">Balaji Tent House</span>
            </h3>
            <p className="text-xs text-[#2D241E]/70 mb-6">
              Share your experience with our event tenting and decoration services in Jaipur.
            </p>

            {submittedMessage ? (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-center text-emerald-700 text-xs font-semibold">
                Thank you! Your feedback has been published.
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#2D241E] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={newReview.name}
                    onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                    placeholder="e.g. Ramesh Chandra Sharma"
                    className="w-full bg-white border border-[#E8E2D9] rounded-xl p-2.5 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2D241E] mb-1">Event Type</label>
                  <input
                    type="text"
                    value={newReview.eventType}
                    onChange={(e) => setNewReview({ ...newReview, eventType: e.target.value })}
                    placeholder="e.g. Daughter's Wedding Mandap"
                    className="w-full bg-white border border-[#E8E2D9] rounded-xl p-2.5 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2D241E] mb-1">Star Rating</label>
                  <div className="flex items-center space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= newReview.rating ? 'text-[#C5A059] fill-[#C5A059]' : 'text-stone-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#2D241E] mb-1">Your Feedback *</label>
                  <textarea
                    required
                    rows={3}
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    placeholder="Describe how Balaji Tent House helped decorate your event..."
                    className="w-full bg-white border border-[#E8E2D9] rounded-xl p-2.5 text-xs text-[#2D241E] focus:border-[#C5A059] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full royal-red-gradient text-white font-bold py-3 rounded-xl text-xs hover:opacity-90 flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Review</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
