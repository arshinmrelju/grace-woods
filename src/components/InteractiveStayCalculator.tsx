'use client';

import React, { useState } from 'react';
import { 
  Users, Calendar, Flame, Utensils, Check, ArrowRight, 
  MessageCircle, Sparkles, Plus, Minus, Compass, ShieldCheck 
} from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';

interface InteractiveStayCalculatorProps {
  onOpenBooking: () => void;
}

export default function InteractiveStayCalculator({ onOpenBooking }: InteractiveStayCalculatorProps) {
  const [nights, setNights] = useState(2);
  const [guests, setGuests] = useState(8);
  
  // Add-on Toggles
  const [campfire, setCampfire] = useState(true); // Included
  const [bbq, setBbq] = useState(false); // ₹800
  const [keralaMeals, setKeralaMeals] = useState(false); // ₹500 per guest per night
  const [safari, setSafari] = useState(false); // ₹2,500

  // Price Calculations
  const baseRatePerNight = GRACE_WOOD_INFO.basePriceINR;
  const extraGuests = Math.max(0, guests - GRACE_WOOD_INFO.baseGuestCount);
  const extraGuestCostPerNight = extraGuests * GRACE_WOOD_INFO.extraGuestPriceINR;
  const nightlyVillaTotal = baseRatePerNight + extraGuestCostPerNight;

  const villaTotal = nightlyVillaTotal * nights;
  const bbqCost = bbq ? 800 : 0;
  const mealsCost = keralaMeals ? (500 * guests * nights) : 0;
  const safariCost = safari ? 2500 : 0;

  const grandTotal = villaTotal + bbqCost + mealsCost + safariCost;

  const handleWhatsAppQuote = () => {
    let addonsList: string[] = [];
    if (campfire) addonsList.push('Campfire (Included)');
    if (bbq) addonsList.push('Barbecue Setup (₹800)');
    if (keralaMeals) addonsList.push(`Kerala Home Meals for ${guests} guests (₹${mealsCost.toLocaleString('en-IN')})`);
    if (safari) addonsList.push('Muthanga Wildlife Safari Assistance (₹2,500)');

    const text = encodeURIComponent(
      `Hello Grace Wood Service Villa! I customized my Wayanad stay:\n\n` +
      `• Duration: ${nights} Nights\n` +
      `• Guests: ${guests} Guests\n` +
      `• Villa Rent: ₹${villaTotal.toLocaleString('en-IN')}\n` +
      (addonsList.length > 0 ? `• Add-ons: ${addonsList.join(', ')}\n` : '') +
      `• Estimated Total: ₹${grandTotal.toLocaleString('en-IN')}\n\n` +
      `Is this available for my dates?`
    );

    window.open(`https://wa.me/${GRACE_WOOD_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section id="calculator" className="w-full max-w-7xl mx-auto py-16 sm:py-20 px-4 sm:px-8">
      <div className="rounded-[36px] sm:rounded-[44px] bg-[#142018] text-white p-6 sm:p-12 shadow-2xl relative overflow-hidden">
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative z-10 max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3 border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Interactive Customizer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-bold tracking-tight text-white leading-tight">
            Customize Your Wayanad Stay.
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-xl">
            Choose your party size, stay duration, and curated experiences. See your instant price breakdown with transparent pricing and zero hidden fees.
          </p>
        </div>

        {/* Interactive Controls & Live Price Summary */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Customization Sliders & Toggles */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Guests Slider */}
            <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold text-neutral-300 flex items-center gap-2">
                  <Users className="w-4 h-4 text-amber-400" />
                  <span>Number of Guests</span>
                </label>
                <span className="text-base font-bold font-mono text-amber-400">
                  {guests} {guests === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-white/20 rounded-lg"
              />
              <div className="flex justify-between text-[11px] font-mono text-neutral-400 mt-2">
                <span>1 Guest</span>
                <span>Base (8 Guests included)</span>
                <span>Max 15 Guests</span>
              </div>
            </div>

            {/* 2. Nights Stepper */}
            <div className="p-5 rounded-3xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-semibold text-neutral-300 flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Duration of Stay</span>
                  </label>
                  <p className="text-[11px] text-neutral-400">
                    Most groups prefer 2 to 3 nights to explore Wayanad comfortably.
                  </p>
                </div>
                
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setNights(Math.max(1, nights - 1))}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-lg font-bold font-mono text-white">
                    {nights}N
                  </span>
                  <button
                    type="button"
                    onClick={() => setNights(Math.min(14, nights + 1))}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center font-bold text-sm transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Add-on Experience Toggles */}
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400 block">
                Curated Add-on Experiences
              </span>

              {/* Addon: Campfire */}
              <div 
                onClick={() => setCampfire(!campfire)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  campfire ? 'bg-amber-500/15 border-amber-500/40 text-white' : 'bg-white/5 border-white/10 text-neutral-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Flame className={`w-5 h-5 ${campfire ? 'text-amber-400' : 'text-neutral-400'}`} />
                  <div>
                    <div className="text-xs font-semibold">Evening Campfire & Firewood</div>
                    <div className="text-[11px] text-neutral-400">Private outdoor stone hearth circle under the stars</div>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                  FREE / Included
                </span>
              </div>

              {/* Addon: BBQ */}
              <div 
                onClick={() => setBbq(!bbq)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  bbq ? 'bg-amber-500/15 border-amber-500/40 text-white' : 'bg-white/5 border-white/10 text-neutral-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Utensils className={`w-5 h-5 ${bbq ? 'text-amber-400' : 'text-neutral-400'}`} />
                  <div>
                    <div className="text-xs font-semibold">Barbecue Grill & Charcoal Setup</div>
                    <div className="text-[11px] text-neutral-400">Outdoor grill, skewers, and charcoal arranged for self-barbecue</div>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-amber-300">
                  +₹800 Flat
                </span>
              </div>

              {/* Addon: Kerala Meals */}
              <div 
                onClick={() => setKeralaMeals(!keralaMeals)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  keralaMeals ? 'bg-amber-500/15 border-amber-500/40 text-white' : 'bg-white/5 border-white/10 text-neutral-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Utensils className={`w-5 h-5 ${keralaMeals ? 'text-amber-400' : 'text-neutral-400'}`} />
                  <div>
                    <div className="text-xs font-semibold">Traditional Kerala Home-Cooked Meals</div>
                    <div className="text-[11px] text-neutral-400">Authentic breakfast & dinner prepared fresh by resident local cook</div>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-amber-300">
                  +₹500 / guest / night
                </span>
              </div>

              {/* Addon: Safari */}
              <div 
                onClick={() => setSafari(!safari)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                  safari ? 'bg-amber-500/15 border-amber-500/40 text-white' : 'bg-white/5 border-white/10 text-neutral-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Compass className={`w-5 h-5 ${safari ? 'text-amber-400' : 'text-neutral-400'}`} />
                  <div>
                    <div className="text-xs font-semibold">Muthanga / Tholpetty Jeep Safari Assistance</div>
                    <div className="text-[11px] text-neutral-400">Open-top 4x4 jungle jeep safari booking & slot arrangement</div>
                  </div>
                </div>
                <span className="text-xs font-mono font-semibold text-amber-300">
                  +₹2,500 / Jeep
                </span>
              </div>

            </div>

          </div>

          {/* Right: Live Quote Card with 1-Click WhatsApp Send */}
          <div className="lg:col-span-5 bg-white text-neutral-900 p-6 sm:p-8 rounded-[32px] shadow-2xl space-y-6">
            <div className="border-b border-neutral-100 pb-4">
              <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block">
                Estimated Price Breakdown
              </span>
              <h3 className="text-xl font-bold text-neutral-900 mt-0.5">
                Grace Wood Service Villa
              </h3>
              <p className="text-xs text-neutral-500">
                Exclusive entire 3-bedroom private villa in Pulpally, Wayanad
              </p>
            </div>

            {/* Line Items */}
            <div className="space-y-3 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Villa Rent ({nights} Nights x ₹{nightlyVillaTotal.toLocaleString('en-IN')})</span>
                <span className="font-mono font-semibold text-neutral-900">₹{villaTotal.toLocaleString('en-IN')}</span>
              </div>

              {extraGuests > 0 && (
                <div className="flex justify-between text-neutral-500 text-[11px]">
                  <span>Extra guests ({extraGuests} over base 8)</span>
                  <span className="font-mono">+₹{extraGuestCostPerNight * nights}</span>
                </div>
              )}

              {campfire && (
                <div className="flex justify-between text-emerald-700">
                  <span>Evening Campfire & Firewood</span>
                  <span className="font-mono font-semibold">FREE</span>
                </div>
              )}

              {bbq && (
                <div className="flex justify-between">
                  <span>Barbecue Grill & Charcoal Setup</span>
                  <span className="font-mono font-semibold text-neutral-900">₹800</span>
                </div>
              )}

              {keralaMeals && (
                <div className="flex justify-between">
                  <span>Kerala Meals ({guests} Guests x {nights} Days)</span>
                  <span className="font-mono font-semibold text-neutral-900">₹{mealsCost.toLocaleString('en-IN')}</span>
                </div>
              )}

              {safari && (
                <div className="flex justify-between">
                  <span>Muthanga Wildlife Safari Jeep</span>
                  <span className="font-mono font-semibold text-neutral-900">₹2,500</span>
                </div>
              )}
            </div>

            {/* Grand Total */}
            <div className="pt-4 border-t border-neutral-200/80 flex items-baseline justify-between">
              <div>
                <span className="text-[11px] uppercase font-mono text-neutral-400 block">Total Investment</span>
                <span className="text-xs text-neutral-500">Includes all {guests} guests for {nights} nights</span>
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-700">
                ₹{grandTotal.toLocaleString('en-IN')}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-2">
              <button
                onClick={handleWhatsAppQuote}
                className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send Custom Quote to WhatsApp</span>
              </button>

              <button
                onClick={onOpenBooking}
                className="w-full py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-md flex items-center justify-center gap-2 active:scale-98"
              >
                <span>Reserve Online via Firestore</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-[11px] text-center text-neutral-400">
              No advance payment charged online. Your date reservation is confirmed directly by the host.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
