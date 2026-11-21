'use client';

import React, { useState } from 'react';
import { NORDIC_LODGES, NordicLodge } from '@/lib/data';
import { ArrowUpRight, Bed, Bath, Users, Maximize2, Check, Sparkles } from 'lucide-react';

interface NordicLodgesProps {
  onSelectLodge: (lodge: NordicLodge) => void;
}

export default function NordicLodges({ onSelectLodge }: NordicLodgesProps) {
  const [activeLodgeId, setActiveLodgeId] = useState(NORDIC_LODGES[0].id);

  return (
    <section id="lodges" className="w-full py-24 sm:py-36 px-6 sm:px-12 bg-[#eee9df] text-[#131d16]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-24 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-[#9e5a32]"></span>
              <span className="text-xs font-mono tracking-widest uppercase text-[#9e5a32]">
                The Three Pavilions
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight">
              Crafted in timber and stone.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md font-light leading-relaxed">
            Each pavilion was placed on its own natural contour to ensure unbroken sightlines of the mountain mist.
          </p>
        </div>

        {/* Lodges Stacked Editorial Cards */}
        <div className="space-y-24 sm:space-y-36">
          {NORDIC_LODGES.map((lodge, index) => (
            <div
              key={lodge.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-14 items-center"
            >
              {/* Photo Essay Visual Column */}
              <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative group rounded-3xl overflow-hidden shadow-2xl bg-neutral-900">
                  <img
                    src={lodge.heroImage}
                    alt={lodge.name}
                    className="w-full aspect-[16/10] sm:aspect-[16/11] object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
                  />
                  {/* Subtle top pill */}
                  <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-[#131d16]/80 backdrop-blur-md text-white text-xs font-mono border border-white/20">
                    {lodge.subtitle}
                  </div>
                  {/* Secondary Photo Insert */}
                  <div className="absolute -bottom-2 right-6 hidden sm:block w-36 h-28 rounded-2xl overflow-hidden border-4 border-[#eee9df] shadow-xl group-hover:translate-y-[-6px] transition-transform duration-500">
                    <img
                      src={lodge.secondaryImage}
                      alt={`${lodge.name} detail`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Editorial Description & Booking Column */}
              <div className={`lg:col-span-5 space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div>
                  <span className="text-[11px] font-mono tracking-widest uppercase text-[#9e5a32]">
                    Pavilion 0{index + 1}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-serif font-normal mt-1 mb-3 text-[#131d16]">
                    {lodge.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-light text-neutral-600 leading-relaxed">
                    {lodge.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-neutral-700 font-light leading-relaxed">
                  {lodge.description}
                </p>

                {/* Specs Bar */}
                <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#131d16]/10 text-xs font-mono text-neutral-600">
                  <div>
                    <span className="text-[10px] text-neutral-400 block uppercase">Capacity</span>
                    <span>{lodge.specs.guests} Guests</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block uppercase">Bedrooms</span>
                    <span>{lodge.specs.bedrooms} Suites</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-neutral-400 block uppercase">Living Space</span>
                    <span>{lodge.specs.sqFt} sq ft</span>
                  </div>
                </div>

                {/* Key Amenities */}
                <ul className="space-y-2 text-xs text-neutral-600 font-light">
                  {lodge.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-2.5">
                      <Check className="w-3.5 h-3.5 text-[#9e5a32] shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Nightly Price & Reserve CTA */}
                <div className="pt-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-neutral-400 block">Nightly Rate</span>
                    <div className="text-2xl font-serif font-medium text-[#131d16]">
                      ${lodge.pricePerNight} <span className="text-xs font-mono font-normal text-neutral-500">USD</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectLodge(lodge)}
                    className="px-8 py-3.5 rounded-full bg-[#131d16] hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 flex items-center gap-2 shadow-md hover:scale-[1.02] active:scale-98"
                  >
                    <span>Reserve Lodge</span>
                    <ArrowUpRight className="w-4 h-4 text-[#9e5a32]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
