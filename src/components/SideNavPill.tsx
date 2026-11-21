'use client';

import React, { useState } from 'react';
import { Home, Search, LayoutGrid, FileText, Bell, Settings, Moon, Sun, Compass } from 'lucide-react';

interface SideNavPillProps {
  onOpenBooking: () => void;
  onSelectSection?: (sectionId: string) => void;
}

export default function SideNavPill({ onOpenBooking, onSelectSection }: SideNavPillProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'villas' | 'booking'>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleNav = (tab: 'home' | 'search' | 'villas' | 'booking', sectionId?: string) => {
    setActiveTab(tab);
    if (sectionId && onSelectSection) {
      onSelectSection(sectionId);
    }
  };

  return (
    <aside aria-label="Quick navigation" className="flex flex-col items-center justify-between py-4 px-2 w-12 sm:w-14 rounded-full bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.06)] text-neutral-600 transition-all duration-300">
      {/* Top Icons */}
      <div className="flex flex-col items-center gap-3">
        {/* Home */}
        <button
          onClick={() => handleNav('home', 'hero')}
          title="Home Sanctuary"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            activeTab === 'home'
              ? 'bg-[#18241a] text-white shadow-md'
              : 'hover:bg-white/80 hover:text-neutral-900 text-neutral-500'
          }`}
        >
          <Home className="w-4 h-4" />
        </button>

        {/* Search / Explore */}
        <button
          onClick={() => handleNav('search', 'villas')}
          title="Search Retreats"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            activeTab === 'search'
              ? 'bg-[#18241a] text-white shadow-md'
              : 'hover:bg-white/80 hover:text-neutral-900 text-neutral-500'
          }`}
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Villa Catalog */}
        <button
          onClick={() => handleNav('villas', 'villas')}
          title="Architectural Pavilions"
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
            activeTab === 'villas'
              ? 'bg-[#18241a] text-white shadow-md'
              : 'hover:bg-white/80 hover:text-neutral-900 text-neutral-500'
          }`}
        >
          <LayoutGrid className="w-4 h-4" />
        </button>

        {/* Booking Inquiry */}
        <button
          onClick={onOpenBooking}
          title="Reserve a Stay"
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/80 hover:text-neutral-900 text-neutral-500 transition-all"
        >
          <FileText className="w-4 h-4" />
        </button>

        {/* User Avatar */}
        <div className="relative my-1">
          <div className="w-8 h-8 rounded-full overflow-hidden border border-white shadow-sm ring-1 ring-emerald-900/10">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
              alt="Guest Concierge"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"></span>
        </div>

        {/* Notifications */}
        <button
          onClick={onOpenBooking}
          title="Concierge Notifications"
          className="relative w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/80 hover:text-neutral-900 text-neutral-500 transition-all"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
        </button>
      </div>

      {/* Divider */}
      <div className="w-5 h-[1px] bg-neutral-200/80 my-3" />

      {/* Bottom Controls */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={() => handleNav('booking', 'experiences')}
          title="Highland Experiences"
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/80 hover:text-neutral-900 text-neutral-500 transition-all"
        >
          <Compass className="w-4 h-4" />
        </button>

        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          title="Ambient Lighting Toggle"
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/80 hover:text-neutral-900 text-neutral-500 transition-all"
        >
          {isDarkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          onClick={onOpenBooking}
          title="Concierge Settings"
          className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/80 hover:text-neutral-900 text-neutral-500 transition-all"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
}
