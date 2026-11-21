'use client';

import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, Heart, Bookmark, Share2, 
  MapPin, Home, Bed, Bath, Maximize2, Sparkles, ChevronDown,
  Sun, Sunset, Moon, Volume2, VolumeX, ChevronLeft, ChevronRight,
  Info, Check, Calendar, Users, Eye, X
} from 'lucide-react';
import { SIGNATURE_VILLAS } from '@/lib/data';
import { Villa, VillaHotspot } from '@/types';
import { ambientSound } from '@/lib/ambientSound';

interface HeroInteractiveProps {
  onOpenBooking: (villa: Villa) => void;
  onOpenSavedDrawer: () => void;
  onOpenGuestStories: () => void;
  savedVillas: Villa[];
  onToggleBookmark: (villa: Villa) => void;
}

export default function HeroInteractive({
  onOpenBooking,
  onOpenSavedDrawer,
  onOpenGuestStories,
  savedVillas,
  onToggleBookmark,
}: HeroInteractiveProps) {
  const [villaIndex, setVillaIndex] = useState(0);
  const [lightingMode, setLightingMode] = useState<'day' | 'dusk' | 'night'>('day');
  const [activeTab, setActiveTab] = useState<'specs' | 'floorplan' | 'gallery'>('specs');
  const [activeHotspot, setActiveHotspot] = useState<VillaHotspot | null>(null);
  
  // Interactive like counter state
  const [likedMap, setLikedMap] = useState<{ [id: string]: boolean }>({});
  const [likeCountMap, setLikeCountMap] = useState<{ [id: string]: number }>({
    'lunar-oasis': 4420,
    'pine-canopy': 3890,
    'obsidian-ridge': 5120,
  });
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  // Audio ambient sound
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  // Top filter popovers
  const [showLocationPopover, setShowLocationPopover] = useState(false);
  const [showPropertyPopover, setShowPropertyPopover] = useState(false);
  const [bookingMode, setBookingMode] = useState<'stay' | 'own'>('stay');

  // Active villa
  const villa = SIGNATURE_VILLAS[villaIndex];
  const isBookmarked = savedVillas.some((v) => v.id === villa.id);
  const isLiked = Boolean(likedMap[villa.id]);
  const currentLikeCount = likeCountMap[villa.id] || villa.likeCount;

  // Selected image depending on lighting mode
  const currentImage = villa.lighting[lightingMode] || villa.heroImage;

  const handleNextVilla = () => {
    setActiveHotspot(null);
    setVillaIndex((prev) => (prev + 1) % SIGNATURE_VILLAS.length);
  };

  const handlePrevVilla = () => {
    setActiveHotspot(null);
    setVillaIndex((prev) => (prev - 1 + SIGNATURE_VILLAS.length) % SIGNATURE_VILLAS.length);
  };

  const handleToggleLike = () => {
    const nextState = !isLiked;
    setLikedMap((prev) => ({ ...prev, [villa.id]: nextState }));
    setLikeCountMap((prev) => ({
      ...prev,
      [villa.id]: nextState ? (prev[villa.id] || villa.likeCount) + 1 : (prev[villa.id] || villa.likeCount) - 1,
    }));
    if (nextState) {
      setShowHeartBurst(true);
      setTimeout(() => setShowHeartBurst(false), 900);
    }
  };

  const handleToggleAudio = () => {
    const state = ambientSound.toggle();
    setIsAudioPlaying(state);
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      if (navigator.share) {
        navigator.share({
          title: `Grace Wood — ${villa.name}`,
          text: villa.tagline,
          url: window.location.href,
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(window.location.href);
        alert('Sanctuary link copied to clipboard!');
      }
    }
  };

  return (
    <section className="relative w-full min-h-screen py-4 sm:py-8 px-3 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      {/* Top Header Labels (as seen in the design shot: ORIZON DESIGN / BEST SHOTS) */}
      <header className="w-full max-w-7xl flex items-center justify-between py-2 px-4 mb-3 text-xs font-semibold tracking-widest uppercase text-neutral-600">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-700 animate-pulse"></span>
          <span>ORIZON ARCHITECTURE • GRACE WOOD SANCTUARIES</span>
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <button 
            onClick={onOpenGuestStories}
            className="hover:text-neutral-900 transition-colors hidden sm:flex items-center gap-1.5"
          >
            <span>GUEST STORIES</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-neutral-200/80 font-mono">10K+</span>
          </button>
          <button 
            onClick={() => onOpenBooking(villa)}
            className="hover:text-neutral-900 transition-colors underline underline-offset-4 decoration-emerald-600"
          >
            RESERVE STAY ↗
          </button>
        </div>
      </header>

      {/* Main Glassmorphic Display Frame Container */}
      <div className="relative w-full max-w-7xl rounded-[2.5rem] sm:rounded-[3.5rem] bg-white/70 backdrop-blur-2xl border border-white/80 p-3 sm:p-5 shadow-[0_30px_70px_-20px_rgba(20,30,22,0.18)] overflow-hidden">
        
        {/* Top Interactive Search & Filter Pill Bar */}
        <div className="relative z-30 w-full mb-3 px-3 py-2 flex flex-wrap items-center justify-between gap-3 bg-white/90 backdrop-blur-xl rounded-full border border-white/90 shadow-[0_4px_25px_rgba(0,0,0,0.04)]">
          {/* Stay / Ownership Switcher */}
          <div className="flex items-center bg-neutral-100 p-1 rounded-full">
            <button
              onClick={() => setBookingMode('stay')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                bookingMode === 'stay'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              Reserve Stay
            </button>
            <button
              onClick={() => setBookingMode('own')}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                bookingMode === 'own'
                  ? 'bg-white text-neutral-900 shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              Private Ownership
            </button>
          </div>

          {/* Interactive Filter Pills */}
          <div className="hidden md:flex items-center gap-6 text-xs text-neutral-600 relative">
            {/* Location with Weather & Elevation Dropdown */}
            <div className="relative">
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider flex items-center gap-1">
                <MapPin className="w-2.5 h-2.5" /> Location
              </span>
              <button 
                onClick={() => {
                  setShowLocationPopover(!showLocationPopover);
                  setShowPropertyPopover(false);
                }}
                className="font-medium text-neutral-800 flex items-center gap-1 hover:text-emerald-800 transition-colors"
              >
                <span>{villa.location}</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {/* Location Popover */}
              {showLocationPopover && (
                <div className="absolute top-10 left-0 w-64 p-3.5 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-100 shadow-xl z-50 animate-in fade-in zoom-in-95">
                  <div className="text-[11px] font-semibold text-neutral-800 mb-1">
                    Highland Microclimate
                  </div>
                  <div className="space-y-1 text-xs text-neutral-600">
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Elevation:</span>
                      <span className="font-mono">{villa.elevation}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Temperature:</span>
                      <span className="font-mono text-emerald-800 font-semibold">{villa.temperature}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-neutral-400">Conditions:</span>
                      <span>{villa.weather}</span>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2 border-t border-neutral-100 text-[10px] text-neutral-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-600" />
                    <span>Pure alpine oxygen • Pristine pine reserve</span>
                  </div>
                </div>
              )}
            </div>

            <div className="w-[1px] h-6 bg-neutral-200"></div>

            {/* Property Selector */}
            <div className="relative">
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider flex items-center gap-1">
                <Home className="w-2.5 h-2.5" /> Villa Style
              </span>
              <button 
                onClick={() => {
                  setShowPropertyPopover(!showPropertyPopover);
                  setShowLocationPopover(false);
                }}
                className="font-medium text-neutral-800 flex items-center gap-1 hover:text-emerald-800 transition-colors"
              >
                <span>{villa.name}</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {/* Property Switcher Popover */}
              {showPropertyPopover && (
                <div className="absolute top-10 left-0 w-72 p-2 rounded-2xl bg-white/95 backdrop-blur-xl border border-neutral-100 shadow-xl z-50 animate-in fade-in zoom-in-95 space-y-1">
                  {SIGNATURE_VILLAS.map((v, i) => (
                    <button
                      key={v.id}
                      onClick={() => {
                        setVillaIndex(i);
                        setShowPropertyPopover(false);
                      }}
                      className={`w-full p-2.5 rounded-xl text-left text-xs transition-all flex items-center justify-between ${
                        villa.id === v.id ? 'bg-[#18241a] text-white' : 'hover:bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      <div>
                        <div className="font-medium">{v.name}</div>
                        <div className={`text-[10px] ${villa.id === v.id ? 'text-neutral-300' : 'text-neutral-400'}`}>
                          {v.architecturalStyle}
                        </div>
                      </div>
                      <span className="font-semibold">${v.pricePerNight}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="w-[1px] h-6 bg-neutral-200"></div>

            {/* Price Preview */}
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-400 font-medium uppercase tracking-wider">
                Investment / Night
              </span>
              <span className="font-semibold text-neutral-900">
                ${villa.pricePerNight} <span className="font-normal text-[10px] text-neutral-400">USD</span>
              </span>
            </div>
          </div>

          {/* Direct Reserve Button */}
          <button
            onClick={() => onOpenBooking(villa)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#18241a] hover:bg-neutral-800 text-white text-xs font-medium shadow-md transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>Inquire Sanctuary</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-neutral-300" />
          </button>
        </div>

        {/* Cinematic Viewport Container */}
        <div className="relative w-full min-h-[620px] sm:min-h-[680px] rounded-[2rem] sm:rounded-[3rem] overflow-hidden flex flex-col justify-between p-4 sm:p-8">
          
          {/* Active Villa Background Image with Smooth Crossfade */}
          <div className="absolute inset-0 z-0">
            <img
              key={`${villa.id}-${lightingMode}`}
              src={currentImage}
              alt={villa.name}
              className="w-full h-full object-cover scale-100 transition-all duration-700 ease-out"
            />
            {/* Cinematic Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/35" />
          </div>

          {/* Top Row inside Viewport */}
          <div className="relative z-10 flex items-start justify-between gap-4">
            
            {/* Left Vertical Side Navigation Pill (Interactive) */}
            <div className="hidden lg:flex flex-col items-center justify-between py-4 px-2 w-12 sm:w-14 rounded-full bg-white/75 backdrop-blur-xl border border-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.08)] text-neutral-600">
              <div className="flex flex-col items-center gap-3">
                {/* Home */}
                <button
                  onClick={() => setVillaIndex(0)}
                  title="First Sanctuary"
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    villaIndex === 0 ? 'bg-[#18241a] text-white shadow-md' : 'hover:bg-white text-neutral-600'
                  }`}
                >
                  <Home className="w-4 h-4" />
                </button>

                {/* Explore Next Villa */}
                <button
                  onClick={handleNextVilla}
                  title="Cycle Next Villa"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white text-neutral-600 transition-all"
                >
                  <Eye className="w-4 h-4" />
                </button>

                {/* Saved Bookmarks Drawer Trigger with Counter Badge */}
                <button
                  onClick={onOpenSavedDrawer}
                  title="Saved Sanctuaries"
                  className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-white text-neutral-600 transition-all"
                >
                  <Bookmark className="w-4 h-4" />
                  {savedVillas.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-600 text-[10px] font-mono text-white flex items-center justify-center ring-2 ring-white">
                      {savedVillas.length}
                    </span>
                  )}
                </button>

                {/* Calendar / Booking Modal */}
                <button
                  onClick={() => onOpenBooking(villa)}
                  title="Reserve Sanctuary"
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white text-neutral-600 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                </button>

                {/* Guest Concierge Avatar */}
                <button
                  onClick={onOpenGuestStories}
                  title="Read Verified Guest Reviews"
                  className="relative my-1 w-8 h-8 rounded-full overflow-hidden border border-white shadow-sm ring-1 ring-emerald-900/10"
                >
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                    alt="Concierge"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
                </button>
              </div>

              <div className="w-5 h-[1px] bg-neutral-300/80 my-3" />

              {/* Ambient Sound Synthesizer + Lighting Toggles */}
              <div className="flex flex-col items-center gap-3">
                {/* Audio Mist Toggle */}
                <button
                  onClick={handleToggleAudio}
                  title={isAudioPlaying ? 'Mute Alpine Forest Ambience' : 'Play Alpine Mist & Pine Ambience (Web Audio)'}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isAudioPlaying 
                      ? 'bg-emerald-800 text-white shadow-md animate-pulse' 
                      : 'hover:bg-white text-neutral-600'
                  }`}
                >
                  {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>

                {/* Day / Dusk / Night Cycle */}
                <button
                  onClick={() => {
                    if (lightingMode === 'day') setLightingMode('dusk');
                    else if (lightingMode === 'dusk') setLightingMode('night');
                    else setLightingMode('day');
                  }}
                  title={`Lighting Mode: ${lightingMode}. Click to switch.`}
                  className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white text-neutral-600 transition-all"
                >
                  {lightingMode === 'day' && <Sun className="w-4 h-4 text-amber-500" />}
                  {lightingMode === 'dusk' && <Sunset className="w-4 h-4 text-orange-500" />}
                  {lightingMode === 'night' && <Moon className="w-4 h-4 text-indigo-400" />}
                </button>
              </div>
            </div>

            {/* Center-Left Hero Headline Typography */}
            <div className="flex-1 sm:pl-6 lg:pl-10 pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-medium tracking-wide mb-3 border border-white/20 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{villa.architecturalStyle}</span>
              </div>
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-sans font-medium tracking-tight text-white drop-shadow-md">
                New Way Of <br />
                <span className="font-serif italic font-normal text-white/95">Living</span>
              </h1>
              <p className="mt-3 text-xs sm:text-sm text-neutral-200 max-w-sm sm:max-w-md drop-shadow leading-relaxed">
                {villa.description}
              </p>
            </div>

            {/* Top-Right: Interactive Lighting Mode Controls & Hotspot Toggle */}
            <div className="flex flex-col items-end gap-2 shrink-0">
              {/* Lighting Pills */}
              <div className="p-1 rounded-full bg-white/25 backdrop-blur-md border border-white/30 flex items-center gap-1 shadow-md">
                <button
                  onClick={() => setLightingMode('day')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all ${
                    lightingMode === 'day' ? 'bg-white text-neutral-900 shadow-sm' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Sun className="w-3 h-3 text-amber-500" />
                  <span className="hidden sm:inline">Morning</span>
                </button>
                <button
                  onClick={() => setLightingMode('dusk')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all ${
                    lightingMode === 'dusk' ? 'bg-white text-neutral-900 shadow-sm' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Sunset className="w-3 h-3 text-orange-500" />
                  <span className="hidden sm:inline">Sunset</span>
                </button>
                <button
                  onClick={() => setLightingMode('night')}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium flex items-center gap-1 transition-all ${
                    lightingMode === 'night' ? 'bg-white text-neutral-900 shadow-sm' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Moon className="w-3 h-3 text-indigo-400" />
                  <span className="hidden sm:inline">Night</span>
                </button>
              </div>

              {/* Villa Switcher Dots */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs font-mono">
                <span>0{villaIndex + 1}</span>
                <span className="text-white/40">/</span>
                <span className="text-white/60">0{SIGNATURE_VILLAS.length}</span>
              </div>
            </div>

          </div>

          {/* Interactive Architectural Hotspot Pins overlaid in the 3D space */}
          {villa.hotspots.map((hs) => {
            const isSelected = activeHotspot?.id === hs.id;
            return (
              <div
                key={hs.id}
                className="absolute z-20 transition-all pointer-events-auto"
                style={{ left: `${hs.xPercent}%`, top: `${hs.yPercent}%` }}
              >
                {/* Hotspot Pin Button */}
                <button
                  onClick={() => setActiveHotspot(isSelected ? null : hs)}
                  className={`relative group flex items-center justify-center w-8 h-8 rounded-full transition-all ${
                    isSelected ? 'bg-emerald-600 scale-110' : 'bg-white/85 hover:bg-white scale-100 hover:scale-110'
                  } shadow-[0_0_20px_rgba(255,255,255,0.6)] backdrop-blur-md border border-white`}
                  title={hs.title}
                >
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#18241a]'}`} />
                  <span className="absolute inset-0 rounded-full border border-white animate-ping opacity-75" />
                </button>

                {/* Hotspot Detailed Tooltip Card */}
                {isSelected && (
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-4 w-64 p-3.5 rounded-2xl bg-white/95 backdrop-blur-2xl border border-white/90 shadow-2xl text-neutral-800 animate-in fade-in zoom-in-95 z-30">
                    <div className="flex items-start justify-between gap-1 mb-1">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                          {hs.specTag || 'Architectural Element'}
                        </span>
                        <h4 className="text-xs font-semibold text-neutral-900">{hs.title}</h4>
                      </div>
                      <button
                        onClick={() => setActiveHotspot(null)}
                        className="text-neutral-400 hover:text-neutral-800 p-0.5"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-neutral-600 leading-relaxed mb-2">
                      {hs.description}
                    </p>
                    <div className="text-[10px] text-neutral-400 italic font-mono border-t border-neutral-100 pt-1.5">
                      {hs.subtitle}
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Bottom Floating Cards Row (Matching Reference Layout) */}
          <div className="relative z-10 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            
            {/* Left Card: "Find The Perfect Sanctuary" + Verified Reviews (Clickable) */}
            <div 
              onClick={onOpenGuestStories}
              className="lg:col-span-5 bg-white/85 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] p-5 sm:p-6 border border-white/90 shadow-[0_20px_40px_rgba(0,0,0,0.12)] cursor-pointer hover:bg-white/95 transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-base sm:text-lg font-medium text-neutral-900">
                  Find The Perfect Sanctuary
                </h3>
                <span className="text-xs text-neutral-400 group-hover:text-emerald-700 transition-colors flex items-center gap-0.5 font-medium">
                  <span>Guest Stories</span>
                  <ChevronRight className="w-3 h-3" />
                </span>
              </div>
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
                  <div className="w-8 h-8 rounded-full bg-neutral-100 group-hover:bg-[#18241a] group-hover:text-white flex items-center justify-center text-neutral-700 transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            {/* Center Monogram Crest Badge */}
            <div className="hidden lg:flex lg:col-span-2 justify-center items-center pb-2">
              <div className="w-14 h-14 rounded-2xl bg-[#201538] text-white flex items-center justify-center shadow-xl border border-white/30 transform hover:scale-105 transition-all">
                <span className="text-2xl font-serif font-bold tracking-tighter">gw</span>
              </div>
            </div>

            {/* Right Card: Villa Details, Interactive Tabs (Specs / Floorplan / Gallery) & Actions */}
            <div className="lg:col-span-5 bg-white/85 backdrop-blur-2xl rounded-3xl sm:rounded-[2rem] p-5 sm:p-6 border border-white/90 shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
              {/* Header with Title and Diagonal Inquire Button */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="text-lg sm:text-xl font-medium text-neutral-900">
                    {villa.name}
                  </h3>
                  <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-emerald-700 shrink-0" />
                    <span>{villa.location}</span>
                  </p>
                </div>

                <button
                  onClick={() => onOpenBooking(villa)}
                  title="Reserve this sanctuary"
                  className="w-10 h-10 rounded-full bg-[#18241a] text-white hover:bg-neutral-800 flex items-center justify-center shadow-md transition-all hover:scale-105"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Interactive Tabs: Specs | Floor Plan | Gallery */}
              <div className="flex gap-1.5 p-1 rounded-xl bg-neutral-100 text-xs font-medium text-neutral-600 mb-3">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`flex-1 py-1 rounded-lg text-center transition-all ${
                    activeTab === 'specs' ? 'bg-white text-neutral-900 shadow-sm' : 'hover:text-neutral-900'
                  }`}
                >
                  Specs
                </button>
                <button
                  onClick={() => setActiveTab('floorplan')}
                  className={`flex-1 py-1 rounded-lg text-center transition-all ${
                    activeTab === 'floorplan' ? 'bg-white text-neutral-900 shadow-sm' : 'hover:text-neutral-900'
                  }`}
                >
                  Floor Plan
                </button>
                <button
                  onClick={() => setActiveTab('gallery')}
                  className={`flex-1 py-1 rounded-lg text-center transition-all ${
                    activeTab === 'gallery' ? 'bg-white text-neutral-900 shadow-sm' : 'hover:text-neutral-900'
                  }`}
                >
                  Gallery ({villa.gallery.length})
                </button>
              </div>

              {/* Tab 1: Specs Grid Chips */}
              {activeTab === 'specs' && (
                <div className="grid grid-cols-2 gap-2 text-[11px] text-neutral-600 mb-4 bg-neutral-50/80 p-2.5 rounded-2xl border border-neutral-100 animate-in fade-in">
                  <div className="flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{villa.specs.areaSqFt} sq ft built</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Home className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{villa.specs.yardSqFt} sq ft grounds</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bed className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{villa.specs.bedrooms} bedrooms</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{villa.specs.bathrooms} luxury baths</span>
                  </div>
                </div>
              )}

              {/* Tab 2: Floor Plan Overview */}
              {activeTab === 'floorplan' && (
                <div className="text-[11px] text-neutral-600 mb-4 bg-neutral-50/80 p-2.5 rounded-2xl border border-neutral-100 animate-in fade-in space-y-1.5">
                  <div className="flex justify-between font-medium text-neutral-800">
                    <span>Deck: {villa.floorPlan.deckArea}</span>
                    <span>Levels: {villa.floorPlan.levels}</span>
                  </div>
                  <ul className="space-y-1 text-neutral-500">
                    {villa.floorPlan.highlightRooms.slice(0, 2).map((room, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span className="truncate">{room}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tab 3: Mini Gallery Angle Switcher */}
              {activeTab === 'gallery' && (
                <div className="flex gap-2 mb-4 overflow-x-auto pb-1 no-scrollbar animate-in fade-in">
                  {villa.gallery.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightingMode(idx === 0 ? 'day' : idx === 1 ? 'dusk' : 'night')}
                      className="w-14 h-12 rounded-xl overflow-hidden shrink-0 border border-neutral-200 hover:scale-105 transition-all"
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Bottom Interactive Reactions & Counter */}
              <div className="flex items-center justify-between text-xs text-neutral-500 pt-2 border-t border-neutral-100 relative">
                {/* Floating Heart Particle */}
                {showHeartBurst && (
                  <span className="absolute -top-4 left-6 text-red-500 animate-bounce text-sm">
                    ❤️ +1
                  </span>
                )}

                <div className="flex items-center gap-4">
                  {/* Like Button */}
                  <button
                    onClick={handleToggleLike}
                    className="flex items-center gap-1.5 hover:text-red-600 transition-colors"
                    title="Like sanctuary"
                  >
                    <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                    <span className="font-mono text-[11px]">{currentLikeCount.toLocaleString()}</span>
                  </button>

                  {/* Bookmark Button */}
                  <button
                    onClick={() => onToggleBookmark(villa)}
                    className="flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
                    title={isBookmarked ? 'Remove from saved' : 'Save to favorites drawer'}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-neutral-900 text-neutral-900' : ''}`} />
                    <span className="font-mono text-[11px]">
                      {isBookmarked ? 'Saved' : 'Save'}
                    </span>
                  </button>

                  {/* Share */}
                  <button
                    onClick={handleShare}
                    className="hover:text-neutral-900 transition-colors"
                    title="Share Villa"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Nightly Rate */}
                <div className="text-right">
                  <span className="text-xs text-neutral-400 block text-[10px] uppercase">Rate</span>
                  <span className="font-semibold text-neutral-900">
                    ${villa.pricePerNight} <span className="font-normal text-[11px] text-neutral-500">/ night</span>
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Footer Bar: Controls & Swipe Navigation */}
      <div className="w-full max-w-7xl flex items-center justify-between mt-4 px-4 text-xs font-medium text-neutral-600">
        <div className="flex items-center gap-4">
          <button
            onClick={handleToggleLike}
            className="flex items-center gap-1.5 hover:text-neutral-900 transition-colors"
          >
            <span>Like & Follow</span>
            <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
          </button>
          
          <button
            onClick={onOpenSavedDrawer}
            className="hidden sm:flex items-center gap-1 hover:text-neutral-900 transition-colors"
          >
            <span>Saved Sanctuaries ({savedVillas.length})</span>
          </button>
        </div>

        {/* Villa Carousel Stepper ("Swipe >>") */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevVilla}
            className="p-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 hover:bg-white text-neutral-700 transition-all shadow-sm"
            title="Previous Villa"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleNextVilla}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white/80 hover:bg-white text-neutral-800 transition-all shadow-sm group"
          >
            <span>Next Sanctuary</span>
            <span className="group-hover:translate-x-0.5 transition-transform">»</span>
          </button>
        </div>
      </div>

    </section>
  );
}
