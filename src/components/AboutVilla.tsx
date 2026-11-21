'use client';

import React from 'react';
import { Home, Coffee, Flame, Utensils, Wifi, Sparkles, Check, TreePine, ShieldCheck } from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';

export default function AboutVilla() {
  return (
    <section id="about" className="w-full max-w-7xl mx-auto py-16 sm:py-24 px-4 sm:px-8">
      {/* Section Header */}
      <div className="max-w-3xl mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold uppercase tracking-wider mb-3 border border-amber-200">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>Exclusive Homestay Experience</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 leading-tight">
          Everything You Need for a Relaxing Wayanad Getaway.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">
          Grace Wood Service Villa is designed for privacy and comfort. When you book, the entire property is reserved exclusively for your family or friends group.
        </p>
      </div>

      {/* Grid of Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Villa Layout */}
        <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
            <Home className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900 mb-2">
            3 Bedrooms + Living Hall
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
            Three well-appointed bedrooms with comfortable king wooden beds and clean linens. Includes 1 attached toilet and 1 common toilet, both equipped with 24/7 hot water geysers.
          </p>
          <ul className="space-y-1.5 text-xs text-neutral-500 border-t border-neutral-100 pt-3">
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> King-size wooden beds with fresh linen</li>
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Spacious living hall with LED TV & dining</li>
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Veranda overlooking green plantation</li>
          </ul>
        </div>

        {/* Card 2: Kitchen & Kerala Dining */}
        <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
            <Utensils className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900 mb-2">
            Home Cooking & Full Kitchen
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
            Enjoy self-cooking in our fully equipped kitchen with gas stove, refrigerator, and utensils. Alternatively, request traditional Kerala meals prepared fresh by our local cook.
          </p>
          <ul className="space-y-1.5 text-xs text-neutral-500 border-t border-neutral-100 pt-3">
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Gas stove, refrigerator & dining sets</li>
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Local Kerala breakfast & dinner on request</li>
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Fresh morning Wayanad tea & coffee</li>
          </ul>
        </div>

        {/* Card 3: Campfire & Plantation */}
        <div className="p-7 rounded-3xl bg-white border border-neutral-200/80 shadow-xs hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-5">
            <Flame className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-neutral-900 mb-2">
            Campfire & 4-Acre Plantation
          </h3>
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
            Step outside into 4 acres of peaceful Robusta coffee bushes and black pepper vines. Gather in the evening around a warm wood campfire hearth under clear starry skies.
          </p>
          <ul className="space-y-1.5 text-xs text-neutral-500 border-t border-neutral-100 pt-3">
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Dedicated outdoor stone campfire circle</li>
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Barbecue grill setup available</li>
            <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-amber-600" /> Private morning nature walk trails</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
