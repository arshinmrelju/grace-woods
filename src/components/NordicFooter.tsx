'use client';

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function NordicFooter() {
  return (
    <footer className="w-full bg-[#131d16] text-[#f5f2eb] border-t border-white/10 pt-20 pb-12 px-6 sm:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16 pb-16 border-b border-white/10">
          {/* Brand & Narrative */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-serif text-2xl font-medium tracking-tight text-white block">
              Grace Wood
            </span>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed max-w-sm">
              An intimate collection of three private timber pavilions nestled in high mountain mist. Designed for presence, warmth, and solitude.
            </p>
            <div className="pt-2 text-xs font-mono text-[#9e5a32]">
              11°24′N 76°42′E • Elevation 2,240m
            </div>
          </div>

          {/* Location & Microclimate */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
              Location
            </span>
            <div className="text-xs text-neutral-300 font-light space-y-1">
              <p>Ooty Pine Ridge Reserve</p>
              <p>Highland Valley, Nilgiris</p>
              <p className="text-neutral-500 pt-2">Helicopter Pad Available</p>
              <p className="text-neutral-500">Private Host Escort from Coimbatore</p>
            </div>
          </div>

          {/* Inquiries */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-400 block">
              Concierge Inquiries
            </span>
            <div className="text-xs text-neutral-300 font-light space-y-2">
              <p>Direct Host: +1 (555) 234-5678</p>
              <p>concierge@gracewoodsanctuary.com</p>
              <div className="pt-2 flex items-center gap-4 text-xs font-mono text-[#9e5a32]">
                <a href="#lodges" className="hover:underline">The Pavilions</a>
                <a href="#rituals" className="hover:underline">Nordic Rituals</a>
                <a href="#philosophy" className="hover:underline">Philosophy</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-500 gap-4">
          <div>
            © {new Date().getFullYear()} Grace Wood Sanctuary. All rights reserved.
          </div>
          <div>
            Protected Write-Only Cloud Firestore Architecture.
          </div>
        </div>
      </div>
    </footer>
  );
}
