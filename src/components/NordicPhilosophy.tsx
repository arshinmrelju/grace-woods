'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

export default function NordicPhilosophy() {
  return (
    <section id="philosophy" className="w-full py-24 sm:py-36 px-6 sm:px-12 bg-[#f5f2eb] text-[#131d16]">
      <div className="max-w-7xl mx-auto">
        {/* Subtitle Header */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[1px] bg-[#9e5a32]"></span>
          <span className="text-xs font-mono tracking-widest uppercase text-[#9e5a32]">
            Our Philosophy
          </span>
        </div>

        {/* Big Editorial Quote */}
        <div className="max-w-4xl mb-16 sm:mb-24">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal leading-tight tracking-tight text-[#131d16]">
            We believe the greatest luxury today is quiet space — the scent of raw cedar, the rhythm of mountain rain, and firelight on timber.
          </h2>
        </div>

        {/* Asymmetrical Photo Essay + Architectural Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
          {/* Main Large Photo */}
          <div className="lg:col-span-7 relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-neutral-200">
              <img
                src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1600&auto=format&fit=crop"
                alt="Nordic outdoor cedar soak tub in pine forest"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-out"
              />
            </div>
            <div className="absolute -bottom-4 left-6 sm:left-10 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md text-xs font-mono text-neutral-600 border border-neutral-200 shadow-sm">
              Geothermal Soak • 38°C Natural Mineral Water
            </div>
          </div>

          {/* Right Narrative & Supporting Photo */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-sm sm:text-base text-neutral-700 font-light leading-relaxed">
              <p>
                Perched at 2,240 meters above sea level within a secluded 120-acre pine reserve, Grace Wood was conceived not as a standard hotel, but as an architectural refuge from hyper-connectivity.
              </p>
              <p>
                Each lodge is positioned to face only the untamed mist valley, offering absolute seclusion. There are no televisions, no intrusive chimes — only floor-to-ceiling glass, custom vinyl audio systems, and wood-burning cast iron stoves.
              </p>
            </div>

            {/* Smaller Detail Photo */}
            <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1540518614846-7ede433c4b4f?q=80&w=1000&auto=format&fit=crop"
                alt="Fireplace warmth and wool textiles"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Material Palette Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#131d16]/10 text-xs font-mono text-neutral-600">
              <div>
                <span className="text-[10px] uppercase text-[#9e5a32] block">Framing</span>
                <span>Nordic Larch & Charred Cedar</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#9e5a32] block">Flooring</span>
                <span>Radiant Heated Basalt Slate</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#9e5a32] block">Textiles</span>
                <span>Unbleached Wool & Linen</span>
              </div>
              <div>
                <span className="text-[10px] uppercase text-[#9e5a32] block">Glazing</span>
                <span>Acoustic Low-Iron Glass</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
