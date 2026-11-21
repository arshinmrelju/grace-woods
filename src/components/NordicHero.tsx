'use client';

import React, { useState } from 'react';
import { ArrowDown, Calendar, Users, ArrowUpRight } from 'lucide-react';

interface NordicHeroProps {
  onCheckAvailability: (dates: { checkIn: string; checkOut: string; guests: number }) => void;
}

export default function NordicHero({ onCheckAvailability }: NordicHeroProps) {
  // Setup default dates: tomorrow + 3 days
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const defaultCheckIn = tomorrow.toISOString().split('T')[0];

  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 5);
  const defaultCheckOut = dayAfter.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCheckAvailability({ checkIn, checkOut, guests });
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-between pt-24 pb-12 px-6 sm:px-12 bg-[#131d16] text-white overflow-hidden">
      {/* Full-bleed background cinematic image with subtle atmospheric gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2200&auto=format&fit=crop"
          alt="Grace Wood Alpine Lodge"
          className="w-full h-full object-cover scale-105 filter brightness-[0.78] contrast-[1.05]"
        />
        {/* Soft natural mountain vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131d16] via-transparent to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
      </div>

      {/* Top Tagline Spacer */}
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 sm:pt-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-[11px] font-mono tracking-widest uppercase border border-white/15 text-white/90">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Nordic Alpine Sanctuary • Elevation 2,240m</span>
        </div>
      </div>

      {/* Central Editorial Headline */}
      <div className="relative z-10 max-w-7xl mx-auto w-full py-12 sm:py-20">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-normal leading-[1.05] tracking-tight max-w-4xl text-white">
          Where the pine forest breathes and time slows down.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-white/80 max-w-xl font-light leading-relaxed">
          An intimate collection of three private timber pavilions nestled in high mountain mist. Hand-hewn cedar, wood-burning hearths, and natural geothermal baths.
        </p>
      </div>

      {/* Floating Bottom Reservation Dock (Seamless 2-Step Entry) */}
      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <form
          onSubmit={handleSubmit}
          className="p-3 sm:p-4 rounded-3xl sm:rounded-full bg-[#f5f2eb]/95 backdrop-blur-xl border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.3)] text-[#131d16] flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4"
        >
          {/* Check-In */}
          <div className="flex-1 w-full px-4 py-2 border-b sm:border-b-0 sm:border-r border-[#131d16]/10 flex flex-col justify-center">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 flex items-center gap-1.5 mb-1">
              <Calendar className="w-3 h-3 text-[#9e5a32]" /> Arrival
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer text-neutral-800"
            />
          </div>

          {/* Check-Out */}
          <div className="flex-1 w-full px-4 py-2 border-b sm:border-b-0 sm:border-r border-[#131d16]/10 flex flex-col justify-center">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 flex items-center gap-1.5 mb-1">
              <Calendar className="w-3 h-3 text-[#9e5a32]" /> Departure
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer text-neutral-800"
            />
          </div>

          {/* Guests */}
          <div className="w-full sm:w-44 px-4 py-2 flex flex-col justify-center">
            <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 flex items-center gap-1.5 mb-1">
              <Users className="w-3 h-3 text-[#9e5a32]" /> Guests
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="bg-transparent text-sm font-medium focus:outline-none cursor-pointer text-neutral-800"
            >
              <option value={1}>1 Guest</option>
              <option value={2}>2 Guests (Couple)</option>
              <option value={4}>4 Guests (Family)</option>
              <option value={6}>6 Guests (Estate)</option>
              <option value={8}>8+ Private Group</option>
            </select>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#131d16] hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 shrink-0 shadow-md active:scale-95"
          >
            <span>Check Availability</span>
            <ArrowUpRight className="w-4 h-4 text-[#9e5a32]" />
          </button>
        </form>

        {/* Scroll down indicator */}
        <div className="text-center mt-6 hidden sm:block">
          <a
            href="#philosophy"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-white/50 hover:text-white transition-colors uppercase"
          >
            <span>Explore the Sanctuary</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
