'use client';

import React from 'react';
import { MapPin, Phone, MessageCircle, Mail, ArrowUp } from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';

export default function VillaFooter() {
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Grace Wood Service Villa, I would like to inquire about booking details.`
    );
    window.open(`https://wa.me/${GRACE_WOOD_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <footer className="w-full bg-[#131d16] text-white pt-16 pb-12 px-4 sm:px-8 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 pb-12 border-b border-neutral-800">
          {/* Col 1: Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/brand/logo.png"
                alt="Grace Wood Service Villa Logo"
                className="h-12 sm:h-14 w-auto object-contain brightness-110"
              />
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-sm leading-relaxed">
              An exclusive 3-bedroom private plantation villa in Pulpally, Wayanad. Featuring 4 acres of coffee and spice trails, evening campfires, and authentic Kerala home-cooked dining.
            </p>
            <div className="text-xs font-mono text-emerald-400 pt-1">
              Pulpally, Wayanad • Kerala, India
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-2.5 text-xs text-neutral-400">
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-300 block mb-2 font-semibold">
              Explore
            </span>
            <p><a href="#intro" className="hover:text-white transition-colors">Overview</a></p>
            <p><a href="#about" className="hover:text-white transition-colors">The Villa Spaces</a></p>
            <p><a href="#gallery" className="hover:text-white transition-colors">Photo Gallery</a></p>
            <p><a href="#location" className="hover:text-white transition-colors">Wayanad Sightseeing</a></p>
            <p><a href="#booking" className="text-emerald-400 font-semibold hover:underline">Rates & Reservations</a></p>
          </div>

          {/* Col 3: Direct Host Contacts */}
          <div className="md:col-span-4 space-y-3 text-xs text-neutral-400">
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-300 block mb-2 font-semibold">
              Direct Contact & Host
            </span>
            <div className="flex items-center gap-2 text-neutral-300">
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+91 98470 12345</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>WhatsApp: +91 98470 12345</span>
            </div>
            <div className="flex items-center gap-2 text-neutral-300">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>Near Pulpally Town, Wayanad, Kerala - 673579</span>
            </div>

            <div className="pt-2">
              <button
                onClick={handleWhatsApp}
                className="px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat with Host on WhatsApp</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <div>
            © {new Date().getFullYear()} Grace Wood Service Villa. All rights reserved.
          </div>
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-1 hover:text-white transition-colors text-neutral-400"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
