'use client';

import React from 'react';
import { Heart, ArrowUpRight, ShieldCheck, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/60 bg-white/40 backdrop-blur-xl mt-16 py-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        
        {/* Brand identity */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-lg bg-[#18241a] text-white flex items-center justify-center text-xs font-serif font-bold">
              GW
            </div>
            <span className="font-serif text-lg font-medium tracking-tight text-neutral-900">
              Grace Wood
            </span>
          </div>
          <p className="text-xs text-neutral-500 max-w-sm">
            Architectural forest sanctuaries nestled in pristine highland pine reserves. Designed for mindful living.
          </p>
          <div className="mt-2 text-[11px] text-neutral-400 font-mono">
            11°24′N 76°42′E • Ooty Pine Ridge, Elevation 2,240m
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-600 font-medium">
          <a href="#villas" className="hover:text-neutral-900 transition-colors">Villas & Suites</a>
          <a href="#experiences" className="hover:text-neutral-900 transition-colors">Highland Experiences</a>
          <span className="text-neutral-300">|</span>
          <span className="flex items-center gap-1 text-emerald-800">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Firestore Protected Enquiries</span>
          </span>
        </div>

        {/* Copyright */}
        <div className="text-xs text-neutral-400">
          © {new Date().getFullYear()} Grace Wood Sanctuary. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
