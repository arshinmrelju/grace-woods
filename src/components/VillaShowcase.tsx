'use client';

import React, { useState } from 'react';
import { SIGNATURE_VILLAS } from '@/lib/data';
import { Villa } from '@/types';
import { ArrowUpRight, Bed, Bath, Maximize2, Sparkles, Check, ChevronRight } from 'lucide-react';

interface VillaShowcaseProps {
  onSelectVilla: (villa: Villa) => void;
}

export default function VillaShowcase({ onSelectVilla }: VillaShowcaseProps) {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [activeImageIndex, setActiveImageIndex] = useState<{ [villaId: string]: number }>({});

  const handleNextImage = (villaId: string, max: number) => {
    setActiveImageIndex((prev) => ({
      ...prev,
      [villaId]: ((prev[villaId] || 0) + 1) % max,
    }));
  };

  return (
    <section id="villas" className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/70 backdrop-blur-md text-[#18241a] text-xs font-semibold uppercase tracking-widest border border-white/80 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
            <span>Architectural Collection</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-sans font-medium text-neutral-900 tracking-tight">
            Curated Forest Sanctuaries
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-xl">
            Each villa is an architectural dialogue between curved organic glass, charred timber, and the untamed misty highland pines.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="mt-6 md:mt-0 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {['all', '4+ Bedrooms', 'Panoramic Views', 'Private Pools'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveTab(filter)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all border ${
                activeTab === filter
                  ? 'bg-[#18241a] text-white border-[#18241a] shadow-sm'
                  : 'bg-white/80 text-neutral-600 border-white/80 hover:bg-white'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Villa Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {SIGNATURE_VILLAS.map((villa) => {
          const currentImgIndex = activeImageIndex[villa.id] || 0;
          const currentImage = villa.gallery[currentImgIndex] || villa.lighting.day;

          return (
            <div
              key={villa.id}
              className="group rounded-3xl sm:rounded-[2.5rem] bg-white/80 backdrop-blur-xl border border-white/80 shadow-[0_15px_40px_rgba(0,0,0,0.06)] overflow-hidden flex flex-col justify-between hover:shadow-[0_25px_50px_rgba(0,0,0,0.12)] transition-all duration-300"
            >
              {/* Image Carousel Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900">
                <img
                  src={currentImage}
                  alt={villa.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Nightly price pill on top-left */}
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md text-xs font-semibold text-neutral-900 shadow-sm border border-white/80">
                  ${villa.pricePerNight} <span className="text-neutral-500 font-normal">/ night</span>
                </div>

                {/* Rating Badge on top-right */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-xs font-medium text-white flex items-center gap-1 border border-white/20">
                  <span>★</span>
                  <span>{villa.rating}</span>
                </div>

                {/* Gallery Slide Indicator */}
                {villa.gallery.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage(villa.id, villa.gallery.length);
                    }}
                    className="absolute bottom-4 right-4 px-3 py-1 rounded-full bg-white/80 backdrop-blur-md text-[11px] font-medium text-neutral-800 hover:bg-white transition-all flex items-center gap-1 shadow-sm"
                  >
                    <span>Photo {currentImgIndex + 1}/{villa.gallery.length}</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Villa Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-800">
                    {villa.location}
                  </span>
                  <h3 className="text-xl font-medium text-neutral-900 mt-1 mb-2">
                    {villa.name}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    {villa.tagline}
                  </p>

                  {/* Spec Row */}
                  <div className="flex items-center gap-4 py-3 border-y border-neutral-100 text-xs text-neutral-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{villa.specs.areaSqFt} sq ft</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bed className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{villa.specs.bedrooms} Beds</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{villa.specs.bathrooms} Baths</span>
                    </div>
                  </div>

                  {/* Amenities highlights */}
                  <ul className="space-y-1.5 mb-6">
                    {villa.amenities.slice(0, 3).map((amenity, i) => (
                      <li key={i} className="text-[11px] text-neutral-600 flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Booking Trigger Button */}
                <button
                  onClick={() => onSelectVilla(villa)}
                  className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-neutral-900 hover:text-white text-neutral-900 border border-neutral-200/90 text-xs font-semibold shadow-sm transition-all flex items-center justify-between group-hover:border-neutral-900"
                >
                  <span>Request Sanctuary Dates</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
