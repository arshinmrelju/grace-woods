'use client';

import React from 'react';
import { NORDIC_RITUALS } from '@/lib/data';

export default function NordicRituals() {
  return (
    <section id="rituals" className="w-full py-24 sm:py-36 px-6 sm:px-12 bg-[#131d16] text-[#f5f2eb]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-16 sm:mb-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[1px] bg-[#9e5a32]"></span>
            <span className="text-xs font-mono tracking-widest uppercase text-[#9e5a32]">
              Living with Nature
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-tight text-white">
            Nordic rituals in high mountain air.
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
            At Grace Wood, luxury is found in physical presence — warm stones against cedar, hot broth on a misty morning, and absolute quiet under the night sky.
          </p>
        </div>

        {/* 4 Rituals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {NORDIC_RITUALS.map((ritual, idx) => (
            <div
              key={idx}
              className="group flex flex-col justify-between rounded-3xl overflow-hidden bg-white/5 border border-white/10 p-4 hover:border-white/20 transition-all duration-500"
            >
              <div>
                {/* Photo Frame */}
                <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 bg-neutral-800">
                  <img
                    src={ritual.image}
                    alt={ritual.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Step & Title */}
                <span className="text-xs font-mono text-[#9e5a32] block mb-1">
                  Ritual {ritual.step}
                </span>
                <h3 className="text-lg font-serif font-normal text-white mb-1">
                  {ritual.title}
                </h3>
                <span className="text-[11px] font-mono text-neutral-400 block mb-3 italic">
                  {ritual.tagline}
                </span>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">
                  {ritual.description}
                </p>
              </div>

              <div className="w-full h-[1px] bg-white/10 mt-6 pt-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
