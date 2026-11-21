'use client';

import React, { useState } from 'react';
import { Maximize2, X, Sparkles } from 'lucide-react';
import { VILLA_GALLERY } from '@/lib/data';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<any | null>(null);

  const categories = ['all', 'Villa & Grounds', 'Interiors', 'Bedrooms', 'Experiences', 'Plantation'];

  const filteredImages = activeCategory === 'all'
    ? VILLA_GALLERY
    : VILLA_GALLERY.filter((img) => img.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <section id="gallery" className="w-full max-w-6xl mx-auto py-16 px-4 sm:px-6">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md text-neutral-800 text-xs font-semibold uppercase tracking-wider mb-2 border border-white">
            <Sparkles className="w-3 h-3 text-neutral-600" />
            <span>Plantation Walk & Stay</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-semibold tracking-tight text-neutral-900">
            Grace Wood Villa Gallery
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 max-w-md mt-1">
            Browse our 3 bedrooms, spacious family hall, night campfire hearth, and 4-acre coffee plantation.
          </p>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-white/70 p-1.5 rounded-full border border-neutral-200/60 shadow-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              {cat === 'all' ? 'All Photos' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredImages.map((img) => (
          <div
            key={img.id}
            onClick={() => setSelectedImage(img)}
            className="group relative rounded-3xl overflow-hidden bg-white shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-white cursor-pointer hover:shadow-xl transition-all duration-300"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-900">
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
            
            {/* Overlay Gradient on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
              <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-300">
                {img.category}
              </span>
              <h3 className="text-sm font-semibold leading-tight mt-0.5">{img.title}</h3>
              <p className="text-[11px] text-neutral-200 mt-1 line-clamp-2">{img.caption}</p>
            </div>

            {/* Quick Zoom Button */}
            <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md text-neutral-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-sm">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95"
          >
            <div className="relative aspect-[16/10] bg-black">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 sm:p-6 bg-white">
              <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block mb-1">
                {selectedImage.category}
              </span>
              <h3 className="text-lg font-semibold text-neutral-900">{selectedImage.title}</h3>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{selectedImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
