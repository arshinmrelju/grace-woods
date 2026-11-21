'use client';

import React, { useState } from 'react';
import { 
  ArrowUpRight, Heart, Bookmark, Share2, 
  MapPin, Home, Bed, Bath, Maximize2, Sparkles, ChevronDown 
} from 'lucide-react';
import SideNavPill from './SideNavPill';
import { SIGNATURE_VILLAS } from '@/lib/data';
import { Villa } from '@/types';

interface HeroProps {
  onOpenBooking: (villa?: Villa) => void;
  onExploreVillas: () => void;
}

export default function Hero({ onOpenBooking, onExploreVillas }: HeroProps) {
  const [selectedVillaIndex, setSelectedVillaIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookingType, setBookingType] = useState<'stay' | 'own'>('stay');
  const [selectedLocation, setSelectedLocation] = useState('Highland Ridge');
  const [selectedPropertyType, setSelectedPropertyType] = useState('Architectural Villa');

  const currentVilla = SIGNATURE_VILLAS[selectedVillaIndex];

  return (
    <section className="relative w-full min-h-screen py-6 sm:py-10 px-3 sm:px-6 lg:px-10 flex flex-col items-center justify-center">
      {/* Top Header Labels (as seen in the design shot: ORIZON DESIGN / BEST SHOTS) */}
      <header className="w-full max-w-7xl flex items-center justify-between py-3 px-4 mb-4 text-xs font-semibold tracking-widest uppercase text-neutral-600">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-700"></span>
          <span>GRACE WOOD • ARCHITECTURAL SANCTUARIES</span>
        </div>
        <div className="flex items-center gap-6">
          <button 
            onClick={onExploreVillas} 
            className="hover:text-neutral-900 transition-colors hidden sm:block"
          >
            DISCOVER VILLAS
          </button>
          <button 
            onClick={() => onOpenBooking(currentVilla)}
            className="hover:text-neutral-900 transition-colors underline underline-offset-4 decoration-emerald-600"
          >
            RESERVE STAY ↗
          </button>
        </div>
      </header>

      {/* Main Glassmorphic Display Frame Container */}
      <div className="relative w-full max-w-7xl rounded-[2.5rem] sm:rounded-[3.25rem] bg-white/70 backdrop-blur-2xl border border-white/70 p-3 sm:p-5 shadow-[0_25px_60px_-15px_rgba(20,30,22,0.18)] overflow-hidden">
        
        {/* Top Search & Filter Pill Bar */}
        <div className="w-full mb-4 px-2 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-3 bg-white/80 backdrop-blur-xl rounded-full border border-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
          {/* Stay / Own Switcher */}
          <div className="flex items-center bg-neutral-100/80 p-1 rounded-full">
            <button
              onClick={() => setBookingType('stay')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                bookingType === 'stay'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              Reserve Stay
            </button>
            <button
              onClick={() => setBookingType('own')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                bookingType === 'own'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              Private Ownership
            </button>
          </div>

          {/* Filter Attributes Dropdowns */}
          <div className="hidden md:flex items-center gap-6 text-xs text-neutral-600">
            {/* Location */}
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5" /> Location
              </span>
              <button 
                onClick={() => setSelectedLocation(selectedLocation === 'Highland Ridge' ? 'Whispering Woods' : 'Highland Ridge')}
                className="font-medium text-neutral-800 flex items-center gap-1 hover:text-emerald-800 transition-colors"
              >
                {selectedLocation} <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>
            </div>

            <div className="w-[1px] h-6 bg-neutral-200"></div>

            {/* Property Type */}
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider flex items-center gap-1">
                <Home className="w-2.5 h-2.5" /> Property Type
              </span>
              <button 
                onClick={() => setSelectedPropertyType(selectedPropertyType === 'Architectural Villa' ? 'Forest Pavilion' : 'Architectural Villa')}
                className="font-medium text-neutral-800 flex items-center gap-1 hover:text-emerald-800 transition-colors"
              >
                {selectedPropertyType} <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>
            </div>

            <div className="w-[1px] h-6 bg-neutral-200"></div>

            {/* Price / Rate */}
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider">
                Nightly Rate
              </span>
              <span className="font-medium text-neutral-800">
                From ${currentVilla.pricePerNight}
              </span>
            </div>
          </div>

          {/* Inquire CTA Pill */}
          <button
            onClick={() => onOpenBooking(currentVilla)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-900 text-xs font-semibold border border-neutral-200 shadow-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Inquire Stay</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-700" />
          </button>
        </div>

        {/* Cinematic Main Viewport with Organic Curvilinear Architecture */}
        <div className="relative w-full min-h-[580px] sm:min-h-[640px] rounded-[2rem] sm:rounded-[2.75rem] overflow-hidden flex flex-col justify-between p-4 sm:p-8">
          
          {/* Background Architectural Villa Image with Ambient Lighting */}
          <div className="absolute inset-0 z-0">
            <img
              src={currentVilla.heroImage}
              alt={currentVilla.name}
              className="w-full h-full object-cover scale-105 transition-transform duration-1000 ease-out"
            />
            {/* Gradient overlays to replicate the warm glowing futuristic curved lighting */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
          </div>

          {/* Top Bar inside Viewport: Left Vertical Icon Pill + Hero Heading */}
          <div className="relative z-10 flex items-start justify-between">
            {/* Floating Left Vertical Navigation Pill (Replicating reference design) */}
            <div className="hidden lg:block pt-4">
              <SideNavPill 
                onOpenBooking={() => onOpenBooking(currentVilla)} 
                onSelectSection={onExploreVillas} 
              />
            </div>

            {/* Large Futuristic Hero Typography in Center */}
            <div className="w-full text-center sm:text-left sm:pl-8 lg:pl-12 pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-medium tracking-wide mb-3 border border-white/20">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Private Highland Sanctuaries</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-medium tracking-tight text-white drop-shadow-md">
                New Way Of <br />
                <span className="font-serif italic font-normal text-white/95">Living</span>
              </h1>
              <p className="mt-4 text-xs sm:text-sm text-neutral-200 max-w-sm sm:max-w-md drop-shadow">
                Discover extraordinary private architectural homes set within misty mountain pine reserves. Whether seeking an intimate restorative retreat or private investment.
              </p>
            </div>

            {/* Villa Switcher Dots on top right */}
            <div className="flex gap-2 p-2 rounded-full bg-white/20 backdrop-blur-md border border-white/20 shrink-0">
              {SIGNATURE_VILLAS.map((villa, idx) => (
                <button
                  key={villa.id}
                  onClick={() => setSelectedVillaIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    selectedVillaIndex === idx ? 'bg-white scale-125' : 'bg-white/40 hover:bg-white/70'
                  }`}
                  title={villa.name}
                />
              ))}
            </div>
          </div>

          {/* Bottom Floating Cards Row (Matching the reference layout) */}
          <div className="relative z-10 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            
            {/* Left Card: "Find The Perfect Place" + "10K+ Properties / Guests" */}
            <div className="lg:col-span-5 bg-white/85 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] p-5 sm:p-6 border border-white/90 shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
              <h3 className="text-base sm:text-lg font-medium text-neutral-900 mb-1">
                Find The Perfect Sanctuary
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                Our bespoke concierge connects you with secluded mountain architecture and world-class nature retreats. Start your journey to mindful serenity.
              </p>

              {/* Stat & Avatars Pill */}
              <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-semibold text-neutral-900">10K+</span>
                  <span className="text-xs text-neutral-500">Stays Hosted</span>
                </div>

                {/* Avatar Stack + Arrow */}
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop"
                      alt="Guest"
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop"
                      alt="Guest"
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120&auto=format&fit=crop"
                      alt="Guest"
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <button 
                    onClick={onExploreVillas}
                    className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Center Brand Emblem Monogram Badge (like the purple curved crest in the reference) */}
            <div className="hidden lg:flex lg:col-span-2 justify-center items-center pb-2">
              <div className="w-14 h-14 rounded-2xl bg-[#2a1a4a] text-white flex items-center justify-center shadow-xl border border-white/30 transform hover:scale-105 transition-all">
                <span className="text-2xl font-serif font-bold tracking-tighter">gw</span>
              </div>
            </div>

            {/* Right Card: Villa Details, Specs & Interactive Actions */}
            <div className="lg:col-span-5 bg-white/85 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] p-5 sm:p-6 border border-white/90 shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
              {/* Header with Title and Diagonal Inquire Button */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-medium text-neutral-900">
                    {currentVilla.name}
                  </h3>
                  <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                    <span>{currentVilla.address}</span>
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(currentVilla)}
                  title="Inquire about this sanctuary"
                  className="w-10 h-10 rounded-full bg-[#18241a] text-white hover:bg-neutral-800 flex items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Short Description */}
              <p className="text-xs text-neutral-600 line-clamp-2 leading-relaxed mb-4">
                {currentVilla.description}
              </p>

              {/* Specs Grid Chips */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-600 mb-4 bg-neutral-50/80 p-2.5 rounded-2xl border border-neutral-100">
                <div className="flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{currentVilla.specs.areaSqFt} sq ft</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Home className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{currentVilla.specs.yardSqFt} sq ft grounds</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{currentVilla.specs.bedrooms} bedrooms</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{currentVilla.specs.bathrooms} luxury baths</span>
                </div>
              </div>

              {/* Bottom Interactive Reactions & Counter */}
              <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-neutral-100">
                <div className="flex items-center gap-4">
                  {/* Like Button */}
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className="flex items-center gap-1.5 hover:text-red-600 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                    <span className="font-mono text-[11px]">{isLiked ? '4.5K' : '4.4K'}</span>
                  </button>

                  {/* Bookmark Button */}
                  <button
                    onClick={() => setIsBookmarked(!isBookmarked)}
                    className="flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-neutral-800 text-neutral-800' : ''}`} />
                    <span className="font-mono text-[11px]">157</span>
                  </button>

                  {/* Share */}
                  <button
                    onClick={() => {
                      if (navigator.share) {
                        navigator.share({ title: currentVilla.name, url: window.location.href });
                      }
                    }}
                    className="hover:text-neutral-900 transition-colors"
                    title="Share Villa"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Nightly Rate */}
                <div className="text-right">
                  <span className="text-xs text-neutral-400 block text-[10px] uppercase">Rate</span>
                  <span className="font-semibold text-neutral-900">${currentVilla.pricePerNight} <span className="font-normal text-[11px] text-neutral-500">/ night</span></span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Footer bar matching reference "Like & Follow ♡" / "Swipe >>" */}
      <div className="w-full max-w-7xl flex items-center justify-between mt-4 px-4 text-xs font-medium text-neutral-600">
        <div className="flex items-center gap-1.5">
          <span>Like & Follow</span>
          <Heart className="w-3.5 h-3.5 text-neutral-500" />
        </div>
        <button
          onClick={onExploreVillas}
          className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 hover:bg-white text-neutral-800 transition-all shadow-sm"
        >
          <span>Explore All Sanctuaries</span>
          <span>»</span>
        </button>
      </div>

    </section>
  );
}
