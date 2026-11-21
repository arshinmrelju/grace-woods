'use client';

import React, { useState } from 'react';
import { 
  Home, Bed, Coffee, Flame, Utensils, TreePine, 
  Check, Sparkles, ArrowRight, Eye, Users, Bath, Maximize2 
} from 'lucide-react';

interface Zone {
  id: string;
  name: string;
  category: string;
  image: string;
  tagline: string;
  specs: string[];
  description: string;
  highlights: string[];
}

const ZONES: Zone[] = [
  {
    id: 'hall',
    name: 'Spacious Family Living Hall',
    category: 'Interior & Dining',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Expansive family living room with dining area and smart entertainment',
    specs: ['650 sq ft area', 'Comfortable sofa seating', 'Smart LED TV', '6-seater dining table'],
    description: 'Designed as the central gathering hub for families and friends. Open layout with large windows offering cross ventilation and sweeping views of the surrounding green coffee plantation.',
    highlights: [
      'High-speed Wi-Fi coverage throughout',
      'Solid wooden furniture and dining table',
      'Board games (Carrom, Chess, Playing Cards) provided',
    ],
  },
  {
    id: 'master-bed',
    name: 'Master Bedroom with Balcony View',
    category: 'Bedrooms',
    image: 'https://images.unsplash.com/photo-1540518614846-7ede433c4b4f?q=80&w=1600&auto=format&fit=crop',
    tagline: 'King wooden bed opening to peaceful green plantation mornings',
    specs: ['King size bed', 'Attached modern toilet', 'Hot water geyser', 'Wardrobe & mirror'],
    description: 'A serene sanctuary featuring solid teakwood craftsmanship, premium orthopedic mattress, and large glass windows that welcome the gentle morning Wayanad mist.',
    highlights: [
      'Attached private bathroom with 24/7 hot water',
      'Plantation view balcony seating',
      'Fresh linen, blankets, and towels provided',
    ],
  },
  {
    id: 'guest-beds',
    name: 'Guest Bedrooms 02 & 03',
    category: 'Bedrooms',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Cozy, clean bedrooms with king beds and natural garden ventilation',
    specs: ['King size wooden beds', 'Common bathroom access', '24/7 hot water', 'Dressing table'],
    description: 'Two spacious secondary bedrooms designed for quiet rest. Perfect for children, grandparents, or friends, with easy access to the main living hall and common bathroom.',
    highlights: [
      'Extra mattresses available for larger groups',
      'Garden view windows with mosquito mesh',
      'Peaceful silence with only the sounds of nature',
    ],
  },
  {
    id: 'kitchen',
    name: 'Full Self-Cooking Kitchen',
    category: 'Kitchen & Dining',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Cook your own meals or request traditional Kerala home dining',
    specs: ['Gas stove & cylinder', 'Double-door refrigerator', 'Cookware & utensils', 'Electric kettle'],
    description: 'Complete freedom to cook your own meals, brew morning Wayanad coffee, or prepare baby food. Our resident caretaker can also arrange authentic Kerala home-cooked breakfast and dinners.',
    highlights: [
      'All basic cookware, pressure cooker, and pans provided',
      'Fresh pure drinking water filter',
      'Cook on request for traditional Malabar chicken curry & appam',
    ],
  },
  {
    id: 'campfire',
    name: 'Night Campfire & BBQ Hearth',
    category: 'Outdoor Experience',
    image: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Dedicated stone campfire circle under starry Wayanad skies',
    specs: ['Stone hearth pit', 'Barbecue grill setup', 'Firewood logs provided', 'Outdoor seating'],
    description: 'The highlight of every evening at Grace Wood. Gather with your group around glowing firewood embers, roast marinated chicken on the BBQ, and enjoy music under clear skies with zero city light pollution.',
    highlights: [
      'Campfire firewood arranged by caretaker',
      'Barbecue grill and skewers available',
      'Outdoor ambient festoon lighting',
    ],
  },
  {
    id: 'plantation',
    name: '4-Acre Coffee & Spice Trails',
    category: 'Estate Grounds',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1600&auto=format&fit=crop',
    tagline: 'Private walking trails through coffee bushes, pepper vines, and palms',
    specs: ['4 acres private land', 'Robusta coffee bushes', 'Black pepper vines', 'Bird watching'],
    description: 'Step outside the villa door directly into our working plantation. Enjoy morning walks through flowering coffee bushes, touch fresh green pepper corns, and spot endemic Malabar birds.',
    highlights: [
      '100% private grounds — exclusive to your booking',
      'Open lawn area for badminton and kids play',
      'Fresh unpolluted Western Ghats mountain breeze',
    ],
  },
];

export default function VillaInteractiveExplorer() {
  const [activeZone, setActiveZone] = useState<Zone>(ZONES[0]);

  return (
    <section id="interactive-spaces" className="w-full max-w-7xl mx-auto py-16 sm:py-24 px-4 sm:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-2 border border-amber-200">
            <Sparkles className="w-3 h-3 text-amber-600" />
            <span>Interactive Estate Tour</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-sans font-bold tracking-tight text-neutral-900">
            Explore Grace Wood Villa Spaces
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mt-1">
            Click on any zone below to preview the interior rooms, kitchen, campfire hearth, and 4-acre coffee estate.
          </p>
        </div>

        <div className="text-xs font-mono text-neutral-500 bg-white px-3.5 py-1.5 rounded-full border border-neutral-200">
          Exclusive to Your Group (No Sharing)
        </div>
      </div>

      {/* Interactive Zone Buttons Strip */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
        {ZONES.map((zone) => {
          const isActive = activeZone.id === zone.id;
          return (
            <button
              key={zone.id}
              onClick={() => setActiveZone(zone)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 border ${
                isActive
                  ? 'bg-amber-600 text-white border-amber-600 shadow-md scale-[1.02]'
                  : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50'
              }`}
            >
              <span>{zone.name}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Showcase Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Large High-Res Zone Photo with Transition */}
        <div className="lg:col-span-7 rounded-[32px] overflow-hidden bg-neutral-900 shadow-xl border border-neutral-200/80 relative min-h-[380px] sm:min-h-[460px] flex flex-col justify-end">
          <img
            key={activeZone.id}
            src={activeZone.image}
            alt={activeZone.name}
            className="absolute inset-0 w-full h-full object-cover filter brightness-[0.92] contrast-[1.05] transition-all duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

          {/* Photo Caption Overlay */}
          <div className="relative z-10 p-6 sm:p-8 text-white">
            <span className="text-[10px] uppercase font-mono tracking-widest text-amber-300 font-bold block mb-1">
              {activeZone.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold">{activeZone.name}</h3>
            <p className="text-xs sm:text-sm text-neutral-200 mt-1 max-w-lg leading-relaxed">
              {activeZone.tagline}
            </p>
          </div>
        </div>

        {/* Right: Zone Details, Specs & Highlights Card */}
        <div className="lg:col-span-5 rounded-[32px] bg-white p-6 sm:p-8 border border-neutral-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
              <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">
                Space Specifications
              </span>
              <span className="text-xs font-mono text-neutral-400">
                Pulpally, Wayanad
              </span>
            </div>

            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-6">
              {activeZone.description}
            </p>

            {/* Quick Spec Chips */}
            <div className="grid grid-cols-2 gap-2 text-xs mb-6">
              {activeZone.specs.map((spec, i) => (
                <div key={i} className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100 font-medium text-neutral-800 flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                  <span className="truncate">{spec}</span>
                </div>
              ))}
            </div>

            {/* Highlights List */}
            <div className="space-y-2 text-xs text-neutral-600 border-t border-neutral-100 pt-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-2">
                What Guests Love
              </span>
              {activeZone.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Zone Switch Hint */}
          <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
            <span>Entire 3-Bed Villa Booking: ₹12,000/night</span>
            <a href="#booking" className="text-amber-700 font-bold hover:underline flex items-center gap-0.5">
              <span>Reserve Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
