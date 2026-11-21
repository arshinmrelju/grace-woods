'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface NordicNavProps {
  onOpenBooking: () => void;
}

export default function NordicNav({ onOpenBooking }: NordicNavProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#f5f2eb]/90 backdrop-blur-md py-4 border-b border-[#131d16]/10 text-[#131d16]'
          : 'bg-gradient-to-b from-black/60 to-transparent py-6 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand Mark */}
        <a href="#" className="flex items-baseline gap-2.5 group">
          <span className="font-serif text-xl sm:text-2xl tracking-tight font-medium">
            Grace Wood
          </span>
          <span className={`text-[11px] font-mono tracking-widest uppercase transition-opacity ${
            scrolled ? 'text-neutral-500' : 'text-white/60'
          }`}>
            2,240m
          </span>
        </a>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wider uppercase">
          <a
            href="#lodges"
            className={`transition-colors hover:text-[#9e5a32] ${
              scrolled ? 'text-neutral-700' : 'text-white/80'
            }`}
          >
            The Lodges
          </a>
          <a
            href="#philosophy"
            className={`transition-colors hover:text-[#9e5a32] ${
              scrolled ? 'text-neutral-700' : 'text-white/80'
            }`}
          >
            Philosophy
          </a>
          <a
            href="#rituals"
            className={`transition-colors hover:text-[#9e5a32] ${
              scrolled ? 'text-neutral-700' : 'text-white/80'
            }`}
          >
            Nordic Rituals
          </a>
        </div>

        {/* Right CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={onOpenBooking}
            className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-300 flex items-center gap-1.5 ${
              scrolled
                ? 'bg-[#131d16] text-[#f5f2eb] hover:bg-neutral-800'
                : 'bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white hover:text-[#131d16]'
            }`}
          >
            <span>Reserve Sanctuary</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
