import React, { useState } from 'react';
import { GALLERY_DATA } from '../data/businessData';
import { GalleryItem } from '../types';
import { Maximize2, MapPin, X, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: 'All Decor Projects' },
    { id: 'mandap', label: 'Wedding Mandaps' },
    { id: 'lighting', label: 'Night Lighting' },
    { id: 'tents', label: 'Waterproof Pandals' },
    { id: 'seating', label: 'VIP Seating' },
    { id: 'haldi', label: 'Haldi & Sangeet' },
  ];

  const filteredItems = activeCategory === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-[#2D241E] text-[#FDFBF7] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-[#C5A059] font-semibold text-xs sm:text-sm tracking-widest uppercase mb-2 block">
            Our Work Portfolio
          </span>
          <h2 className="font-royal text-3xl sm:text-4xl font-extrabold text-[#FDFBF7] mb-4">
            Recent Event <span className="gold-gradient-text">Gallery</span>
          </h2>
          <div className="w-20 h-1 bg-[#C5A059] mx-auto rounded-full mb-6" />
          <p className="text-[#E8E2D9] text-sm sm:text-base">
            Explore authentic photos from recent weddings, sangeet nights, and corporate events organized by Balaji Tent House in Jaipur.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-[#1A130E] font-bold shadow-md'
                  : 'bg-[#1A130E] text-[#E8E2D9] border border-[#3D322B] hover:border-[#C5A059]/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer border border-[#C5A059]/30 shadow-xl hover:border-[#C5A059] transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A130E] via-[#1A130E]/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-3 left-3">
                <span className="bg-[#8E2424] text-white text-[10px] font-bold px-2.5 py-1 rounded-md backdrop-blur-sm shadow-md">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A130E]/80 p-2 rounded-full text-[#C5A059] border border-[#C5A059]/40">
                <Maximize2 className="w-4 h-4" />
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="font-royal text-lg font-bold text-white mb-1 group-hover:text-[#E8D3A7] transition-colors">
                  {item.title}
                </h3>
                <div className="flex items-center space-x-1 text-[#E8E2D9] text-xs">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A130E]/90 backdrop-blur-md">
          <div className="relative max-w-4xl w-full bg-[#2D241E] border border-[#C5A059]/40 rounded-2xl overflow-hidden shadow-2xl text-[#FDFBF7]">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 text-[#E8E2D9] hover:text-white bg-[#1A130E]/80 p-2 rounded-full border border-[#3D322B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[70vh] bg-black flex items-center justify-center">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="max-h-[70vh] w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 bg-[#2D241E]">
              <span className="text-[#C5A059] text-xs font-bold uppercase tracking-wider block mb-1">
                {lightboxImage.categoryLabel}
              </span>
              <h3 className="font-royal text-2xl font-bold text-[#FDFBF7] mb-2">
                {lightboxImage.title}
              </h3>
              <p className="text-[#E8E2D9] text-xs sm:text-sm mb-4">
                {lightboxImage.description}
              </p>
              <div className="flex items-center space-x-1 text-[#E8D3A7] text-xs font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{lightboxImage.location} • Decor by Balaji Tent House</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
