'use client';

import React, { useState, useEffect } from 'react';
import { 
  MapPin, Bed, Bath, Home, Coffee, Users, 
  MessageCircle, Phone, ArrowUpRight, Flame, Sparkles, Check, 
  Volume2, VolumeX, Eye, ChevronRight, Calendar, Plus, Minus, Info, X
} from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';
import { ambientSound } from '@/lib/ambientSound';

interface VillaHeroProps {
  onOpenBooking: () => void;
}

interface Scene {
  id: string;
  name: string;
  tag: string;
  image: string;
  badge: string;
  description: string;
}

interface Hotspot {
  id: string;
  x: number; // percentage
  y: number; // percentage
  label: string;
  preview: string;
  detail: string;
  targetId: string;
}

const HERO_SCENES: Scene[] = [
  {
    id: 'mist',
    name: 'Morning Mist & Plantation',
    tag: '4-Acre Estate',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=2000&auto=format&fit=crop',
    badge: '🌿 820m Altitude • Fresh Mountain Mist',
    description: 'Awaken to cool mountain fog rolling over 4 acres of fragrant Robusta coffee plants and black pepper vines.',
  },
  {
    id: 'villa',
    name: 'The Private Wooden Villa',
    tag: 'Exclusive Property',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2000&auto=format&fit=crop',
    badge: '🏡 3 Bedrooms • 1 Family Living Hall',
    description: 'A secluded sanctuary with wide timber verandas, lawn gardens, and complete privacy for your family.',
  },
  {
    id: 'living',
    name: 'Sunlit Living & Dining Suite',
    tag: 'Spacious Interiors',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop',
    badge: '🛋️ Smart LED TV • 6-Seater Teak Dining',
    description: 'Open airy interiors with high ceilings, plush sofas, dining area, and cross-ventilation looking out to greenery.',
  },
  {
    id: 'campfire',
    name: 'Twilight Campfire & BBQ',
    tag: 'Evening Atmosphere',
    image: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=2000&auto=format&fit=crop',
    badge: '🔥 Dedicated Stone Fire Hearth & Grill',
    description: 'Gather around glowing firewood embers under unpolluted starry skies with sizzling barbecue and laughter.',
  },
];

const ESTATE_HOTSPOTS: Hotspot[] = [
  {
    id: 'spot-bedrooms',
    x: 28,
    y: 48,
    label: '3 King Bedrooms',
    preview: 'https://images.unsplash.com/photo-1540518614846-7ede433c4b4f?q=80&w=800&auto=format&fit=crop',
    detail: 'Comfortable teakwood beds, orthopedic mattresses, attached and common toilets with 24/7 hot water geysers.',
    targetId: '#interactive-spaces',
  },
  {
    id: 'spot-living',
    x: 52,
    y: 62,
    label: 'Family Living Hall',
    preview: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop',
    detail: 'Spacious 650 sq.ft lounge with dining table, sofa suite, LED smart TV, and high-speed Wi-Fi.',
    targetId: '#interactive-spaces',
  },
  {
    id: 'spot-plantation',
    x: 80,
    y: 35,
    label: '4-Acre Spice Walk',
    preview: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=800&auto=format&fit=crop',
    detail: 'Exclusive private trails winding through Robusta coffee, black pepper vines, and tropical fruit trees.',
    targetId: '#interactive-spaces',
  },
  {
    id: 'spot-campfire',
    x: 65,
    y: 78,
    label: 'Campfire & BBQ Hearth',
    preview: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=800&auto=format&fit=crop',
    detail: 'Stone circular pit for evening bonfires, starry skies, and barbecue grilling for your whole group.',
    targetId: '#interactive-spaces',
  },
];

export default function VillaHero({ onOpenBooking }: VillaHeroProps) {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  
  // Interactive Quick Booking Dock state
  const [guestCount, setGuestCount] = useState(8);
  const [stayNights, setStayNights] = useState(2);

  // Dynamic price calculation
  const baseRate = GRACE_WOOD_INFO.basePriceINR; // ₹12,000 for up to 8 guests
  const extraGuests = Math.max(0, guestCount - GRACE_WOOD_INFO.baseGuestCount);
  const nightlyRate = baseRate + (extraGuests * GRACE_WOOD_INFO.extraGuestPriceINR);
  const estimatedTotal = nightlyRate * stayNights;

  const currentScene = HERO_SCENES[activeSceneIndex];

  const toggleSound = () => {
    const status = ambientSound.toggle();
    setIsAudioPlaying(status);
  };

  const handleWhatsAppQuickInquiry = () => {
    const text = encodeURIComponent(
      `Hello Grace Wood Service Villa! I am planning a stay in Pulpally, Wayanad.\n\n` +
      `• Guests: ${guestCount} Guests\n` +
      `• Duration: ${stayNights} Nights\n` +
      `• Estimated Villa Rent: ₹${estimatedTotal.toLocaleString('en-IN')}\n\n` +
      `Could you please confirm availability?`
    );
    window.open(`https://wa.me/${GRACE_WOOD_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <header className="relative w-full bg-[#fbf9f5] text-[#1a1612]">
      
      {/* 1. TOP NAVIGATION BAR WITH OFFICIAL GOLD LOGO */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-amber-900/10 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between">
          
          {/* Official Gold Brand Logo */}
          <a href="#intro" className="flex items-center gap-3 group">
            <img
              src="/brand/logo.png"
              alt="Grace Wood Service Villa"
              className="h-11 sm:h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </a>

          {/* Navigation Anchors */}
          <div className="hidden lg:flex items-center gap-7 text-xs font-semibold text-neutral-600 tracking-wider uppercase">
            <a href="#intro" className="hover:text-amber-700 transition-colors">Overview</a>
            <a href="#interactive-spaces" className="hover:text-amber-700 transition-colors">Villa Spaces</a>
            <a href="#calculator" className="hover:text-amber-700 transition-colors">Stay Customizer</a>
            <a href="#gallery" className="hover:text-amber-700 transition-colors">Photo Gallery</a>
            <a href="#location" className="hover:text-amber-700 transition-colors">Pulpally & Itinerary</a>
            <a href="#booking" className="hover:text-amber-700 transition-colors text-amber-700 font-bold">Rates & Booking</a>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Ambient Nature Sound Toggle */}
            <button
              onClick={toggleSound}
              title={isAudioPlaying ? 'Mute Wayanad breeze' : 'Play ambient Wayanad nature sound'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                isAudioPlaying 
                  ? 'bg-amber-100 text-amber-900 border border-amber-300 ring-2 ring-amber-400/30' 
                  : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
              }`}
            >
              {isAudioPlaying ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-amber-700 animate-pulse" />
                  <span className="hidden sm:inline">Nature Sound: ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
                  <span className="hidden sm:inline">Sound of Wayanad</span>
                </>
              )}
            </button>

            {/* Direct WhatsApp Action */}
            <button
              onClick={handleWhatsAppQuickInquiry}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </button>

            {/* Book Now Button */}
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shadow-sm transition-all active:scale-95"
            >
              <span>Book Stay</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </nav>

      {/* 2. HERO HEADLINE & ESTATE INTRODUCTION */}
      <section id="intro" className="w-full pt-24 sm:pt-28 pb-6 px-4 sm:px-8 max-w-7xl mx-auto">
        
        {/* Top Badges & Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-100/80 border border-amber-300/80 text-amber-900 text-xs font-semibold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Exclusive Entire Villa Booking • 4-Acre Private Coffee & Spice Estate</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-neutral-600">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <MapPin className="w-3.5 h-3.5 text-amber-700" />
            <span>Pulpally, Wayanad, Kerala • Elev 820m</span>
          </div>
        </div>

        {/* Dynamic Main Title & Description */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-6">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-sans font-bold tracking-tight text-neutral-900 leading-[1.12]">
              Wake Up in the <span className="text-amber-800 underline decoration-amber-300 decoration-wavy decoration-2">Wayanad Mist</span>.
            </h1>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
              Step away from ordinary hotels. <strong>Grace Wood Service Villa</strong> is an exclusive 3-bedroom private estate nestled inside 4 acres of fragrant Robusta coffee plants and black pepper vines in Pulpally. Gather around an evening campfire, savor authentic Kerala home-cooked cuisine, and experience peaceful mountain solitude with your family or friends.
            </p>
          </div>

          {/* Quick Price Badge */}
          <div className="lg:col-span-4 bg-white p-4 sm:p-5 rounded-3xl border border-amber-900/10 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">Entire Estate Rate</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 text-[10px] font-semibold border border-emerald-200">
                100% Private Stay
              </span>
            </div>
            <div className="text-2xl sm:text-3xl font-bold font-mono text-neutral-900">
              ₹12,000 <span className="text-xs font-normal text-neutral-500 font-sans">/ night (Up to 8 guests)</span>
            </div>
            <p className="text-[11px] text-amber-800 font-medium mt-1">
              +₹1,000 / night per extra guest (Accommodates up to 15 guests)
            </p>
          </div>
        </div>

        {/* 3. INTERACTIVE LIVING HERO VIEWPORT & SCENE SWITCHER */}
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-neutral-950 aspect-[16/10] sm:aspect-[21/9] w-full shadow-2xl border border-amber-900/10 group select-none">
          
          {/* Main Visual Scene (Cross-fades smoothly) */}
          <img
            key={currentScene.id}
            src={currentScene.image}
            alt={currentScene.name}
            className="w-full h-full object-cover filter brightness-[0.92] contrast-[1.05] animate-in fade-in zoom-in-105 duration-700 ease-out"
          />

          {/* Soft Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30 pointer-events-none" />

          {/* Top Left: Scene Tag & Badge */}
          <div className="absolute top-4 sm:top-6 left-4 sm:left-6 flex flex-wrap items-center gap-2 z-20">
            <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-300 text-xs font-mono font-semibold border border-white/20">
              {currentScene.badge}
            </span>
            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-xs border border-white/10">
              Click pins to inspect spaces
            </span>
          </div>

          {/* Top Right: Sound of Wayanad Floating Button */}
          <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20">
            <button
              onClick={toggleSound}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium backdrop-blur-md transition-all shadow-md ${
                isAudioPlaying 
                  ? 'bg-amber-500 text-white font-bold ring-2 ring-white/50' 
                  : 'bg-black/60 text-white/90 hover:bg-black/80 border border-white/20'
              }`}
            >
              {isAudioPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 animate-bounce" />
                  <span>Ambient Breeze Playing</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4 text-neutral-300" />
                  <span>Turn On Nature Sound</span>
                </>
              )}
            </button>
          </div>

          {/* INTERACTIVE HOTSPOT PINS OVER THE SCENE */}
          {ESTATE_HOTSPOTS.map((spot) => (
            <div
              key={spot.id}
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
            >
              {/* Pulsing Pin Button */}
              <button
                onClick={() => setActiveHotspot(activeHotspot?.id === spot.id ? null : spot)}
                className="group/pin relative flex items-center justify-center p-2 rounded-full focus:outline-none"
              >
                <span className="absolute inset-0 rounded-full bg-amber-400/40 animate-ping" />
                <span className="relative flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 hover:bg-amber-600 text-white border border-white/40 shadow-xl backdrop-blur-md text-xs font-semibold transition-all group-hover/pin:scale-105">
                  <span className="h-2 w-2 rounded-full bg-amber-400" />
                  <span>{spot.label}</span>
                </span>
              </button>
            </div>
          ))}

          {/* HOTSPOT POPUP INSPECTION CARD (When clicked) */}
          {activeHotspot && (
            <div className="absolute bottom-20 left-4 sm:left-8 z-40 max-w-sm w-[calc(100%-2rem)] bg-white/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-amber-200 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-bold font-mono">
                    ESTATE SPOT
                  </span>
                  <h4 className="text-sm font-bold text-neutral-900">{activeHotspot.label}</h4>
                </div>
                <button
                  onClick={() => setActiveHotspot(null)}
                  className="p-1 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-3 items-center mb-3">
                <img
                  src={activeHotspot.preview}
                  alt={activeHotspot.label}
                  className="w-20 h-16 rounded-xl object-cover shrink-0 border border-neutral-200"
                />
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {activeHotspot.detail}
                </p>
              </div>

              <a
                href={activeHotspot.targetId}
                onClick={() => setActiveHotspot(null)}
                className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-colors"
              >
                <span>View Full Space Details</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Bottom Left: Active Scene Caption & Tagline */}
          <div className="absolute bottom-16 sm:bottom-6 left-4 sm:left-8 z-20 max-w-md pointer-events-none">
            <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400 font-semibold block mb-0.5">
              {currentScene.tag}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
              {currentScene.name}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-200 mt-1 line-clamp-2">
              {currentScene.description}
            </p>
          </div>

          {/* Bottom Right: Interactive Scene Selector Tabs */}
          <div className="absolute bottom-4 right-4 sm:right-8 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-md p-1.5 rounded-2xl border border-white/20">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => {
                  setActiveSceneIndex(idx);
                  setActiveHotspot(null);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeSceneIndex === idx
                    ? 'bg-amber-500 text-white font-bold shadow-md'
                    : 'text-neutral-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {scene.tag}
              </button>
            ))}
          </div>
        </div>

        {/* 4. INTERACTIVE LIVE STAY ESTIMATOR & INSTANT BOOKING BAR */}
        <div className="mt-4 sm:mt-6 bg-white rounded-3xl p-4 sm:p-6 border border-neutral-200/80 shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Control 1: Guests Stepper */}
            <div className="md:col-span-3 p-3 rounded-2xl bg-neutral-50 border border-neutral-200/60 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">Guests</span>
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-amber-600" />
                  <span>{guestCount} Guests</span>
                </span>
              </div>
              <div className="flex items-center gap-1 bg-white rounded-xl border border-neutral-200 p-0.5">
                <button
                  type="button"
                  onClick={() => setGuestCount(Math.max(1, guestCount - 1))}
                  className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-700"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setGuestCount(Math.min(15, guestCount + 1))}
                  className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-700"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Control 2: Nights Stepper */}
            <div className="md:col-span-3 p-3 rounded-2xl bg-neutral-50 border border-neutral-200/60 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">Stay Duration</span>
                <span className="text-sm font-bold text-neutral-900 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  <span>{stayNights} {stayNights === 1 ? 'Night' : 'Nights'}</span>
                </span>
              </div>
              <div className="flex items-center gap-1 bg-white rounded-xl border border-neutral-200 p-0.5">
                <button
                  type="button"
                  onClick={() => setStayNights(Math.max(1, stayNights - 1))}
                  className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-700"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setStayNights(Math.min(14, stayNights + 1))}
                  className="w-7 h-7 rounded-lg hover:bg-neutral-100 flex items-center justify-center text-neutral-700"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Control 3: Live Calculation Summary */}
            <div className="md:col-span-3 px-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                Estimated Entire Villa Rent
              </span>
              <div className="text-xl sm:text-2xl font-bold font-mono text-neutral-900">
                ₹{estimatedTotal.toLocaleString('en-IN')}{' '}
                <span className="text-xs font-normal text-neutral-500 font-sans">
                  ({stayNights}N • {guestCount}G)
                </span>
              </div>
              <span className="text-[10px] text-emerald-700 font-medium block">
                Campfire firewood included • Zero sharing
              </span>
            </div>

            {/* Control 4: Fast Action CTAs */}
            <div className="md:col-span-3 flex items-center gap-2">
              <button
                type="button"
                onClick={handleWhatsAppQuickInquiry}
                className="flex-1 py-3 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onOpenBooking}
                className="flex-1 py-3 px-3 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all"
              >
                <span>Reserve</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 5. QUICK ESTATE SPECS DOCK */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex items-center gap-2.5">
            <Bed className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-neutral-400 text-[10px] block font-mono">Bedrooms</span>
              <span className="font-semibold text-neutral-800">3 Private Rooms</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex items-center gap-2.5">
            <Home className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-neutral-400 text-[10px] block font-mono">Living Space</span>
              <span className="font-semibold text-neutral-800">1 Family Hall</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex items-center gap-2.5">
            <Coffee className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-neutral-400 text-[10px] block font-mono">Kitchen</span>
              <span className="font-semibold text-neutral-800">Self Cook / Kerala Food</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex items-center gap-2.5">
            <Bath className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-neutral-400 text-[10px] block font-mono">Bathrooms</span>
              <span className="font-semibold text-neutral-800">2 (1 Attached + 1 Com)</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex items-center gap-2.5">
            <Users className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-neutral-400 text-[10px] block font-mono">Capacity</span>
              <span className="font-semibold text-neutral-800">Up to 15 Guests</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-white border border-neutral-200/70 flex items-center gap-2.5">
            <Flame className="w-4 h-4 text-amber-600 shrink-0" />
            <div>
              <span className="text-neutral-400 text-[10px] block font-mono">Evenings</span>
              <span className="font-semibold text-neutral-800">Campfire & BBQ</span>
            </div>
          </div>
        </div>

      </section>
    </header>
  );
}
