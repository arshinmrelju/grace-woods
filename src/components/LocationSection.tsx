'use client';

import React, { useState } from 'react';
import { 
  MapPin, Navigation, Compass, Plane, Car, ArrowUpRight, 
  TreePine, Sun, Calendar, Clock, Check, ChevronRight, ExternalLink 
} from 'lucide-react';
import { GRACE_WOOD_INFO, WAYANAD_ATTRACTIONS } from '@/lib/data';

interface LocationSectionProps {
  onOpenBooking: () => void;
}

interface ItineraryDay {
  day: string;
  theme: string;
  activities: {
    time: string;
    title: string;
    description: string;
    location: string;
    distance: string;
  }[];
}

const ITINERARIES: Record<'2day' | '3day', ItineraryDay[]> = {
  '2day': [
    {
      day: 'Day 1: Arrival, River Island & Evening Bonfire',
      theme: 'Relaxation & Bamboo Rafting',
      activities: [
        {
          time: '12:00 PM',
          title: 'Check-in to Grace Wood Villa',
          description: 'Settle into your private 3-bedroom villa, enjoy fresh welcome coconut water or Wayanad tea.',
          location: 'Grace Wood Villa, Pulpally',
          distance: '0 km',
        },
        {
          time: '02:30 PM',
          title: 'Kuruva Island Bamboo Rafting',
          description: 'Drift along calm Kabini river streams surrounded by dense evergreen bamboo clusters.',
          location: 'Kuruva Dweep',
          distance: '9 km (15 mins)',
        },
        {
          time: '05:30 PM',
          title: 'Sunset at Kabini Riverbank',
          description: 'Catch the twilight reflections on the Kabini river before heading back to the villa.',
          location: 'Bairakuppa / Kabini Border',
          distance: '5 km (10 mins)',
        },
        {
          time: '07:30 PM',
          title: 'Evening Campfire & Barbecue',
          description: 'Light the wood fire in our stone hearth, play acoustic music, and enjoy hot Kerala grilled dinner.',
          location: 'Grace Wood Campfire Circle',
          distance: 'At the villa',
        },
      ],
    },
    {
      day: 'Day 2: Temple Heritage, Plantation Walk & Departure',
      theme: 'Coffee Trails & Culture',
      activities: [
        {
          time: '07:30 AM',
          title: 'Morning 4-Acre Plantation Nature Walk',
          description: 'Walk through coffee blossom aroma and black pepper vines accompanied by chirping Malabar birds.',
          location: 'Grace Wood Estate Grounds',
          distance: 'At the villa',
        },
        {
          time: '08:30 AM',
          title: 'Traditional Kerala Breakfast',
          description: 'Fresh Appam with vegetable stew or spicy egg curry prepared fresh by our resident cook.',
          location: 'Villa Dining Hall',
          distance: 'At the villa',
        },
        {
          time: '10:00 AM',
          title: 'Historic Seetha Devi Temple Visit',
          description: 'Explore the ancient legendary temple in Pulpally town with serene temple ponds and banyans.',
          location: 'Pulpally Town',
          distance: '2 km (5 mins)',
        },
        {
          time: '11:00 AM',
          title: 'Check-out & Onward Journey',
          description: 'Leave with memorable moments and fresh estate spices packaged directly for your home.',
          location: 'Grace Wood Villa',
          distance: '0 km',
        },
      ],
    },
  ],
  '3day': [
    {
      day: 'Day 1: Highland Arrival & River Island Explorations',
      theme: 'Estate Immersion & River Island',
      activities: [
        {
          time: '01:00 PM',
          title: 'Villa Check-in & Coffee Welcome',
          description: 'Unwind in the spacious family hall after your mountain drive.',
          location: 'Grace Wood Villa',
          distance: '0 km',
        },
        {
          time: '03:00 PM',
          title: 'Kuruva Island Bamboo Walkways',
          description: 'Explore the freshwater delta island and natural bamboo suspension bridges.',
          location: 'Kuruva Dweep',
          distance: '9 km (15 mins)',
        },
        {
          time: '07:00 PM',
          title: 'Starlight Campfire Gathering',
          description: 'Warm firewood bonfire under clear night sky with zero light pollution.',
          location: 'Grace Wood Hearth',
          distance: 'At the villa',
        },
      ],
    },
    {
      day: 'Day 2: Muthanga Jungle Safari & Banasura Dam',
      theme: 'Wildlife Elephants & Mountain Peaks',
      activities: [
        {
          time: '06:30 AM',
          title: 'Muthanga Wildlife Jeep Safari',
          description: 'Morning forest safari spotting wild Asian elephant herds, spotted deer, and gaur.',
          location: 'Wayanad Wildlife Sanctuary',
          distance: '18 km (25 mins)',
        },
        {
          time: '01:30 PM',
          title: 'Banasura Sagar Dam Speedboating',
          description: 'Visit India\'s largest earthen dam and ride speedboats amidst mist-shrouded mountain peaks.',
          location: 'Padinjarathara',
          distance: '32 km (45 mins)',
        },
        {
          time: '08:00 PM',
          title: 'Kerala Malabar Feast & BBQ',
          description: 'Savor traditional Malabar chicken curry, ghee rice, and sizzling BBQ grill.',
          location: 'Grace Wood Villa',
          distance: 'At the villa',
        },
      ],
    },
    {
      day: 'Day 3: Plantation Coffee Picking & Departure',
      theme: 'Local Spices & Souvenirs',
      activities: [
        {
          time: '08:00 AM',
          title: 'Coffee & Pepper Plantation Tour',
          description: 'Learn how Robusta coffee is harvested and dried, touch organic pepper vines.',
          location: 'Grace Wood Estate',
          distance: 'At the villa',
        },
        {
          time: '10:30 AM',
          title: 'Pulpally Town Spice Shopping',
          description: 'Purchase authentic Wayanad cardamom, wild honey, and freshly ground coffee beans.',
          location: 'Pulpally Market',
          distance: '2 km (5 mins)',
        },
        {
          time: '11:30 AM',
          title: 'Leisurely Check-Out',
          description: 'Pack up and conclude your peaceful Kerala holiday.',
          location: 'Grace Wood Villa',
          distance: '0 km',
        },
      ],
    },
  ],
};

export default function LocationSection({ onOpenBooking }: LocationSectionProps) {
  const [activeTab, setActiveTab] = useState<'attractions' | '2day' | '3day'>('attractions');

  const openGoogleMaps = () => {
    window.open('https://maps.google.com/?q=Pulpally,Wayanad,Kerala', '_blank');
  };

  return (
    <section id="location" className="w-full max-w-7xl mx-auto py-16 sm:py-24 px-4 sm:px-8">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold uppercase tracking-wider mb-2 border border-amber-200">
            <Compass className="w-3.5 h-3.5 text-amber-700" />
            <span>Pulpally, Wayanad • Kerala</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
            Location & Curated Wayanad Guide
          </h2>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mt-2 leading-relaxed">
            Grace Wood Service Villa sits in the peaceful highland plantation country of Pulpally, Eastern Wayanad. Close to Kuruva Island and Muthanga Wildlife Sanctuary.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={openGoogleMaps}
            className="px-4 py-2.5 rounded-full bg-white hover:bg-neutral-50 text-neutral-800 text-xs font-semibold border border-neutral-300 transition-all flex items-center gap-1.5 shadow-2xs"
          >
            <Navigation className="w-3.5 h-3.5 text-amber-700" />
            <span>Google Maps</span>
            <ExternalLink className="w-3 h-3 text-neutral-400" />
          </button>

          <button
            onClick={onOpenBooking}
            className="px-5 py-2.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center gap-2 shadow-sm"
          >
            <span>Book Stay</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Tabs: Sightseeing vs Itinerary */}
      <div className="flex items-center gap-2 mb-8 bg-neutral-100 p-1.5 rounded-2xl w-fit border border-neutral-200">
        <button
          onClick={() => setActiveTab('attractions')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'attractions'
              ? 'bg-white text-neutral-900 shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Nearby Attractions (Distances)
        </button>

        <button
          onClick={() => setActiveTab('2day')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === '2day'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Interactive 2-Day Itinerary
        </button>

        <button
          onClick={() => setActiveTab('3day')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === '3day'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'text-neutral-600 hover:text-neutral-900'
          }`}
        >
          Interactive 3-Day Itinerary
        </button>
      </div>

      {/* Grid: Map Card & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Topographic Info & Transit Logistics */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Main Location Spec Card */}
          <div className="rounded-3xl bg-white shadow-md border border-neutral-200/80 p-6 sm:p-7 relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">Address</span>
                <h3 className="text-lg font-bold text-neutral-900">Pulpally, Wayanad</h3>
                <p className="text-xs text-neutral-500 mt-0.5">Kerala, India • PIN 673579</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center">
                <MapPin className="w-5 h-5" />
              </div>
            </div>

            {/* Coordinates & Climate Chips */}
            <div className="grid grid-cols-2 gap-3 text-xs mb-6">
              <div className="p-3 rounded-2xl bg-neutral-50 border border-neutral-100">
                <span className="text-neutral-400 text-[10px] block uppercase font-mono">Elevation</span>
                <span className="font-bold text-neutral-800 font-mono">820m Above Sea</span>
              </div>
              <div className="p-3 rounded-2xl bg-neutral-50 border border-neutral-100">
                <span className="text-neutral-400 text-[10px] block uppercase font-mono">Weather</span>
                <span className="font-bold text-emerald-800 font-mono">21°C Mountain Mist</span>
              </div>
            </div>

            {/* How to Reach Transit Distances */}
            <div className="space-y-3 text-xs text-neutral-600 border-t border-neutral-100 pt-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">Transit Routes</span>
              <div className="flex items-center gap-3">
                <Plane className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Calicut Airport (CCJ) — 105 km (~3.0 hrs)</span>
              </div>
              <div className="flex items-center gap-3">
                <Plane className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Kannur Airport (CNN) — 110 km (~3.2 hrs)</span>
              </div>
              <div className="flex items-center gap-3">
                <Car className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Mysore City (Karnataka) — 130 km (~3.0 hrs)</span>
              </div>
              <div className="flex items-center gap-3">
                <Car className="w-4 h-4 text-amber-700 shrink-0" />
                <span>Bangalore (Via Gundlupet) — 260 km (~5.5 hrs)</span>
              </div>
            </div>
          </div>

          {/* 4-Acre Estate Grounds Highlight */}
          <div className="p-6 rounded-3xl bg-[#163824] text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl" />
            <div className="relative z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300 block mb-1">
                Private Estate Grounds
              </span>
              <h4 className="text-lg font-bold">4 Acres of Coffee & Spices</h4>
              <p className="text-xs text-neutral-200 mt-1 leading-relaxed">
                Step outside directly into aromatic Robusta coffee bushes, black pepper vines, cardamom, and fresh mountain air. 100% exclusive to your reservation.
              </p>
            </div>
          </div>

        </div>

        {/* Right Column: Tab Content */}
        <div className="lg:col-span-7">
          
          {/* TAB 1: NEARBY SIGHTSEEING ATTRACTIONS */}
          {activeTab === 'attractions' && (
            <div className="rounded-3xl bg-white shadow-md border border-neutral-200/80 p-6 sm:p-8 animate-in fade-in">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900">Nearby Wayanad Sightseeing</h3>
                  <p className="text-xs text-neutral-500">Curated day excursions easily accessible from Grace Wood Villa</p>
                </div>
                <span className="text-[11px] font-mono text-amber-800 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                  Pulpally Region
                </span>
              </div>

              <div className="space-y-4">
                {WAYANAD_ATTRACTIONS.map((attraction, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-neutral-50 border border-neutral-100 hover:bg-amber-50/50 hover:border-amber-200 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-neutral-200 shrink-0 shadow-2xs">
                        <img src={attraction.image} alt={attraction.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-neutral-900">{attraction.name}</h4>
                        <p className="text-xs text-amber-800 font-medium">{attraction.category}</p>
                        <p className="text-[11px] text-neutral-500 mt-0.5 line-clamp-1">{attraction.description}</p>
                      </div>
                    </div>

                    <div className="self-end sm:self-center shrink-0">
                      <span className="text-xs font-mono font-semibold text-neutral-800 bg-white px-3 py-1.5 rounded-full border border-neutral-200 shadow-2xs">
                        {attraction.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2 & 3: INTERACTIVE ITINERARIES (2-Day or 3-Day) */}
          {(activeTab === '2day' || activeTab === '3day') && (
            <div className="rounded-3xl bg-white shadow-md border border-neutral-200/80 p-6 sm:p-8 animate-in fade-in">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-neutral-900">
                    {activeTab === '2day' ? 'Recommended 2-Day Stay Plan' : 'Recommended 3-Day Highland Plan'}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    Designed specifically for families and groups staying at Grace Wood
                  </p>
                </div>
                <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {activeTab === '2day' ? 'Weekend Getaway' : 'Complete Wayanad Tour'}
                </span>
              </div>

              <div className="space-y-6">
                {ITINERARIES[activeTab].map((dayPlan, dayIdx) => (
                  <div key={dayIdx} className="border border-neutral-200/80 rounded-2xl p-4 sm:p-5 bg-neutral-50/60">
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-neutral-200">
                      <h4 className="text-sm font-bold text-amber-900 flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-amber-600" />
                        <span>{dayPlan.day}</span>
                      </h4>
                      <span className="text-[11px] text-neutral-500 font-medium">{dayPlan.theme}</span>
                    </div>

                    <div className="space-y-3">
                      {dayPlan.activities.map((act, actIdx) => (
                        <div key={actIdx} className="flex items-start gap-3 text-xs">
                          <span className="font-mono font-semibold text-amber-800 bg-amber-100/70 px-2 py-0.5 rounded-md shrink-0">
                            {act.time}
                          </span>
                          <div className="flex-1">
                            <span className="font-bold text-neutral-900 block">{act.title}</span>
                            <p className="text-neutral-600 text-[11px] mt-0.5">{act.description}</p>
                            <span className="text-[10px] text-neutral-400 font-mono mt-0.5 inline-block">
                              📍 {act.location} ({act.distance})
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
