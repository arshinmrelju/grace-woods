'use client';

import React, { useState } from 'react';
import { 
  ArrowUpRight, Heart, Bookmark, Share2, 
  MapPin, Home, Bed, Bath, Maximize2, Search,
  LayoutGrid, FileText, Bell, Settings, Moon, Sun, 
  ChevronDown, MessageCircle, Phone, Coffee, Users, Flame
} from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';

interface BrandKitHeroProps {
  onOpenBooking: () => void;
}

export default function BrandKitHero({ onOpenBooking }: BrandKitHeroProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(4420);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarksCount, setBookmarksCount] = useState(157);
  const [lighting, setLighting] = useState<'day' | 'night'>('day');

  const handleToggleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount((prev) => (isLiked ? prev - 1 : prev + 1));
  };

  const handleToggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    setBookmarksCount((prev) => (isBookmarked ? prev - 1 : prev + 1));
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Grace Wood Service Villa, I would like to inquire about booking the entire private villa in Pulpally, Wayanad.`
    );
    window.open(`https://wa.me/${GRACE_WOOD_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      if (navigator.share) {
        navigator.share({
          title: GRACE_WOOD_INFO.name,
          text: GRACE_WOOD_INFO.tagline,
          url: window.location.href,
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Grace Wood Villa link copied to clipboard!');
      }
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-between p-3 sm:p-6 lg:p-8 select-none">
      
      {/* Outer Top Header Bar (Matching Exact Reference Layout) */}
      <header className="w-full max-w-6xl flex items-center justify-between px-2 sm:px-6 py-2 text-xs font-semibold tracking-widest uppercase text-neutral-600">
        <div className="flex items-center gap-2">
          <span>GRACE WOOD • WAYANAD</span>
        </div>

        {/* Section Navigation */}
        <nav className="hidden sm:flex items-center gap-6 text-[11px] font-medium tracking-wider">
          <a href="#intro" className="hover:text-neutral-900 transition-colors">Introduction</a>
          <a href="#gallery" className="hover:text-neutral-900 transition-colors">Gallery</a>
          <a href="#location" className="hover:text-neutral-900 transition-colors">Pulpally Location</a>
          <a href="#booking" className="text-neutral-900 font-semibold underline underline-offset-4 decoration-neutral-400 hover:decoration-neutral-900 transition-colors">Book Stay</a>
        </nav>

        <div>
          <span>SERVICE VILLA</span>
        </div>
      </header>

      {/* Main Tablet / Window Frame (Exact Brand Kit Container) */}
      <div className="relative w-full max-w-6xl bg-white rounded-[36px] sm:rounded-[48px] p-3 sm:p-5 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.18)] border border-white">
        
        {/* Top Floating Pill Search & Filter Bar */}
        <div className="relative z-30 w-full mb-3 px-3 py-2 flex flex-wrap items-center justify-between gap-3 bg-white/95 rounded-full border border-neutral-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
          
          {/* Entire Villa Mode Toggle */}
          <div className="flex items-center">
            <span className="px-5 py-2 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-900 shadow-sm">
              Exclusive Entire Villa
            </span>
          </div>

          {/* Location & Villa Specs Pill Dropdowns */}
          <div className="hidden md:flex items-center gap-8 text-xs text-neutral-600">
            {/* Location */}
            <div>
              <span className="text-[10px] text-neutral-400 font-medium flex items-center gap-1 mb-0.5">
                <MapPin className="w-2.5 h-2.5 text-neutral-400" /> Location
              </span>
              <a href="#location" className="font-semibold text-neutral-800 flex items-center gap-1.5 hover:text-neutral-950">
                <span>Pulpally, Wayanad</span>
                <ChevronDown className="w-3.5 h-3.5 text-neutral-400" />
              </a>
            </div>

            {/* Property Layout */}
            <div>
              <span className="text-[10px] text-neutral-400 font-medium flex items-center gap-1 mb-0.5">
                <Home className="w-2.5 h-2.5 text-neutral-400" /> Layout
              </span>
              <span className="font-semibold text-neutral-800 flex items-center gap-1.5">
                <span>3 Bed • 1 Hall • Kitchen</span>
              </span>
            </div>

            {/* Rate */}
            <div>
              <span className="text-[10px] text-neutral-400 font-medium flex items-center gap-1 mb-0.5">
                Nightly Rate
              </span>
              <span className="font-semibold text-neutral-900 font-mono">
                ₹{GRACE_WOOD_INFO.basePriceINR.toLocaleString('en-IN')} <span className="font-normal text-[10px] text-neutral-400">/ night</span>
              </span>
            </div>
          </div>

          {/* WhatsApp / Book CTA Pills */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleWhatsApp}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Host</span>
            </button>

            <button
              onClick={onOpenBooking}
              className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold shadow-sm transition-all"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300" />
            </button>
          </div>

        </div>

        {/* Central Photographic Architecture Viewport (Exact Brand Kit Interior) */}
        <div className="relative w-full min-h-[600px] sm:min-h-[660px] rounded-[30px] sm:rounded-[40px] overflow-hidden flex flex-col justify-between p-5 sm:p-8">
          
          {/* Villa Background Image (Using extracted brand asset with Wayanad mood) */}
          <div className="absolute inset-0 z-0">
            <img
              src="/brand/villa-crop.jpg"
              alt="Grace Wood Service Villa Pulpally"
              className={`w-full h-full object-cover transition-all duration-700 ease-out ${
                lighting === 'night' ? 'brightness-[0.75] contrast-[1.1]' : 'brightness-[0.95]'
              }`}
            />
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />
          </div>

          {/* Top Row: Left Vertical Icon Pill + Headline */}
          <div className="relative z-10 flex items-start gap-6 sm:gap-10">
            
            {/* Left Floating Vertical Navigation Pill */}
            <div className="flex flex-col items-center justify-between py-4 px-2 w-11 sm:w-13 rounded-full bg-white/85 backdrop-blur-xl border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.08)] text-neutral-600 shrink-0">
              <div className="flex flex-col items-center gap-3">
                {/* 1. Home */}
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  title="Home"
                  className="w-8 h-8 rounded-full bg-[#181d1a] text-white flex items-center justify-center shadow-sm"
                >
                  <Home className="w-3.5 h-3.5" />
                </button>

                {/* 2. Gallery */}
                <a
                  href="#gallery"
                  title="Photo Gallery"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </a>

                {/* 3. Location */}
                <a
                  href="#location"
                  title="Pulpally Location"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                </a>

                {/* 4. Bookings */}
                <a
                  href="#booking"
                  title="Online Reservation"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                </a>

                {/* 5. Host Avatar with online dot */}
                <div className="relative my-0.5">
                  <div className="w-7 h-7 rounded-full overflow-hidden border border-white shadow-sm ring-1 ring-black/10">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop"
                      alt="Lodge Host"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
                </div>

                {/* 6. WhatsApp Direct */}
                <button
                  onClick={handleWhatsApp}
                  title="Chat on WhatsApp"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-emerald-700 hover:bg-emerald-50 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Divider */}
              <div className="w-4 h-[1px] bg-neutral-300 my-2.5" />

              {/* Lighting Mood Controls */}
              <div className="flex flex-col items-center gap-2.5">
                <button
                  onClick={() => setLighting('night')}
                  title="Evening Campfire Mood"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    lighting === 'night' ? 'bg-[#181d1a] text-white' : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => setLighting('day')}
                  title="Morning Mist Mood"
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    lighting === 'day' ? 'bg-[#181d1a] text-white' : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Headline & Subtitle Typography (Exact Brand Kit Styling) */}
            <div className="pt-2 max-w-xl">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-medium text-white tracking-tight leading-[1.05] drop-shadow-md">
                New Way Of <br />
                <span>Living</span>
              </h1>
              <p className="mt-4 text-xs sm:text-sm text-neutral-100 max-w-md font-normal leading-relaxed drop-shadow">
                Welcome to <strong>Grace Wood Service Villa</strong>. An exclusive 3-bedroom private sanctuary nestled in a 4-acre coffee and spice plantation in Pulpally, Wayanad. Featuring campfires, Kerala home-cooked dining, and total serenity.
              </p>
            </div>

          </div>

          {/* Bottom Floating Cards Row */}
          <div className="relative z-10 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            
            {/* Bottom-Left White Card: "Find The Perfect Place" */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-6 shadow-[0_15px_35px_rgba(0,0,0,0.12)]">
              <h3 className="text-base font-semibold text-neutral-900 mb-1">
                Find The Perfect Place
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                Enjoy an entire private villa in Wayanad with friends or family. 3 bedrooms, spacious living hall, full kitchen, plantation nature walks, and evening campfire hearth.
              </p>

              {/* Stat & Avatars Row */}
              <div className="flex items-center justify-between pt-2 border-t border-neutral-100">
                <div>
                  <span className="text-2xl font-bold text-neutral-900 block leading-none">10K+</span>
                  <span className="text-[11px] text-neutral-400 font-medium">Happy Guests Hosted</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop"
                      alt="Guest"
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
                      alt="Guest"
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
                      alt="Guest"
                      className="w-7 h-7 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <a
                    href="#gallery"
                    className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Center Monogram Emblem (Exact Brand Kit Crest) */}
            <div className="hidden lg:flex lg:col-span-2 justify-center items-center pb-2">
              <div 
                onClick={handleWhatsApp}
                className="w-14 h-14 rounded-2xl bg-[#281b4d] text-white flex items-center justify-center shadow-xl cursor-pointer hover:scale-105 transition-transform"
                title="Chat with Grace Wood on WhatsApp"
              >
                <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 6v8a5 5 0 0 0 10 0V6" />
                </svg>
              </div>
            </div>

            {/* Bottom-Right Frosted Glass Card: Grace Wood Service Villa */}
            <div className="lg:col-span-5 bg-white/75 backdrop-blur-2xl rounded-3xl p-5 sm:p-6 border border-white/80 shadow-[0_20px_45px_rgba(0,0,0,0.14)] text-neutral-900">
              {/* Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 leading-tight">
                    {GRACE_WOOD_INFO.name}
                  </h3>
                  <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-neutral-400 shrink-0" />
                    <span>{GRACE_WOOD_INFO.location}</span>
                  </p>
                </div>

                <a
                  href="#booking"
                  title="Reserve Villa"
                  className="w-9 h-9 rounded-full bg-white hover:bg-neutral-100 text-neutral-900 flex items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              {/* Description */}
              <p className="text-xs text-neutral-600 leading-relaxed mb-4 line-clamp-3">
                {GRACE_WOOD_INFO.description}
              </p>

              {/* Real Villa Specs Grid */}
              <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-600 mb-4 bg-white/60 p-2.5 rounded-2xl border border-white/80">
                <div className="flex items-center gap-1.5">
                  <Maximize2 className="w-3.5 h-3.5 text-neutral-400" />
                  <span>{GRACE_WOOD_INFO.specs.sqFt} sq ft</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Coffee className="w-3.5 h-3.5 text-neutral-400" />
                  <span>4-Acre Plantation</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-neutral-400" />
                  <span>3 Bedrooms</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bath className="w-3.5 h-3.5 text-neutral-400" />
                  <span>2 Toilets (1 Attached)</span>
                </div>
              </div>

              {/* Reaction & Action Footer */}
              <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-white/60">
                <div className="flex items-center gap-4">
                  {/* Heart */}
                  <button
                    onClick={handleToggleLike}
                    className="flex items-center gap-1 hover:text-red-600 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                    <span className="font-mono text-[11px]">{isLiked ? '4.5K' : '4.4K'}</span>
                  </button>

                  {/* Bookmark */}
                  <button
                    onClick={handleToggleBookmark}
                    className="flex items-center gap-1 hover:text-neutral-900 transition-colors"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-neutral-900 text-neutral-900' : ''}`} />
                    <span className="font-mono text-[11px]">{isBookmarked ? '158' : '157'}</span>
                  </button>

                  {/* Share */}
                  <button
                    onClick={handleShare}
                    className="hover:text-neutral-900 transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Nightly Price Indicator */}
                <div className="text-right">
                  <span className="text-[10px] uppercase font-mono text-neutral-400 block">
                    Entire Villa
                  </span>
                  <span className="text-sm font-semibold text-neutral-900 font-mono">
                    ₹{GRACE_WOOD_INFO.basePriceINR.toLocaleString('en-IN')} <span className="text-[10px] font-normal text-neutral-500">/ night</span>
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Outer Bottom Footer Bar (Exact Reference: Like & Follow ♡ / Swipe >>) */}
      <footer className="w-full max-w-6xl flex items-center justify-between px-2 sm:px-6 py-3 text-xs font-semibold text-neutral-600">
        <button
          onClick={handleToggleLike}
          className="flex items-center gap-1.5 hover:text-neutral-900 transition-colors cursor-pointer"
        >
          <span>Like & Follow</span>
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : 'text-neutral-600'}`} />
        </button>

        <a
          href="#gallery"
          className="px-6 py-2 rounded-full border border-neutral-400/80 bg-white/40 hover:bg-white text-neutral-800 transition-all shadow-sm flex items-center gap-2 group active:scale-95"
        >
          <span>Explore Gallery</span>
          <span className="group-hover:translate-x-1 transition-transform">»</span>
        </a>
      </footer>

    </div>
  );
}
