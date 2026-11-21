'use client';

import React, { useState } from 'react';
import { Calendar, Users, Phone, User, MessageSquare, CheckCircle2, ArrowUpRight, Sparkles, AlertCircle, MessageCircle } from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';
import { submitBookingEnquiry } from '@/lib/firebase';

export default function BookingSection() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const defaultCheckIn = tomorrow.toISOString().split('T')[0];

  const dayAfter = new Date();
  dayAfter.setDate(dayAfter.getDate() + 5);
  const defaultCheckOut = dayAfter.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(8);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  const nights = (checkIn && checkOut && checkOut > checkIn)
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  // Pricing calculation: base price for up to baseGuestCount, extra guests add extraGuestPriceINR per night
  const extraGuests = Math.max(0, guests - GRACE_WOOD_INFO.baseGuestCount);
  const nightlyRate = GRACE_WOOD_INFO.basePriceINR + (extraGuests * GRACE_WOOD_INFO.extraGuestPriceINR);
  const estimatedTotal = nights * nightlyRate;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await submitBookingEnquiry({
        name,
        phone,
        checkIn,
        checkOut,
        guests,
        message: `[GRACE WOOD PULPALLY - ENTIRE VILLA] ${message}`.trim(),
        villaId: 'grace-wood-pulpally',
        villaName: 'Grace Wood Service Villa, Pulpally Wayanad',
      });

      if (!result.success) {
        setError(result.error || 'Failed to submit booking reservation.');
      } else {
        setConfirmationId(result.id!);
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppInstant = () => {
    const text = encodeURIComponent(
      `Hello Grace Wood Service Villa, I would like to book the villa in Pulpally from ${checkIn} to ${checkOut} for ${guests} guests. My name is ${name || 'Guest'}.`
    );
    window.open(`https://wa.me/${GRACE_WOOD_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setMessage('');
    setConfirmationId(null);
  };

  return (
    <section id="booking" className="w-full max-w-6xl mx-auto py-16 px-4 sm:px-6">
      <div className="rounded-[36px] sm:rounded-[44px] bg-white p-6 sm:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.1)] border border-white">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-6 border-b border-neutral-100 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-neutral-600" />
              <span>Direct Reservations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-sans font-semibold tracking-tight text-neutral-900">
              Book Grace Wood Service Villa
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 max-w-md mt-1">
              Entire 3-bedroom private villa with living hall, kitchen, and campfire. Located in Pulpally, Wayanad.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleWhatsAppInstant}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Instant WhatsApp Booking</span>
            </button>
          </div>
        </div>

        {confirmationId ? (
          /* Confirmation State */
          <div className="py-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto ring-8 ring-emerald-50">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-semibold text-neutral-900">
              Enquiry Received with Grace
            </h3>
            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              Thank you, <strong>{name}</strong>. Your stay request for <strong>Grace Wood Service Villa (Pulpally, Wayanad)</strong> from {checkIn} to {checkOut} ({nights} nights, {guests} guests) has been submitted to Firestore.
            </p>
            <div className="p-3 rounded-2xl bg-neutral-50 border border-neutral-200/70 font-mono text-xs text-neutral-700">
              Booking Ref: <strong className="text-neutral-900">{confirmationId}</strong>
            </div>
            <p className="text-xs text-neutral-400">
              Our resident host in Pulpally will call you at <strong>{phone}</strong> within 2 hours.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={handleWhatsAppInstant}
                className="px-6 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Confirm on WhatsApp</span>
              </button>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-neutral-900 text-white text-xs font-medium hover:bg-neutral-800 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Reservation Form */
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Villa Overview Banner */}
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-700 font-semibold block">
                  Pulpally Plantation Villa
                </span>
                <h4 className="text-base font-semibold text-neutral-900">
                  Exclusive Private Booking (3 Bed • 1 Hall • Kitchen • 2 Toilets)
                </h4>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Base rate: ₹{GRACE_WOOD_INFO.basePriceINR.toLocaleString('en-IN')}/night for up to {GRACE_WOOD_INFO.baseGuestCount} guests (+₹{GRACE_WOOD_INFO.extraGuestPriceINR}/night per extra guest)
                </p>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-xs text-neutral-400 block font-mono">Current Nightly Rate</span>
                <span className="text-xl font-bold text-amber-700 font-mono">
                  ₹{nightlyRate.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Dates & Guests Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-200">
                <span className="text-[10px] font-mono uppercase text-neutral-400 flex items-center gap-1 mb-1">
                  <Calendar className="w-3 h-3 text-neutral-500" /> Check-in Date
                </span>
                <input
                  type="date"
                  required
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer"
                />
              </div>

              <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-200">
                <span className="text-[10px] font-mono uppercase text-neutral-400 flex items-center gap-1 mb-1">
                  <Calendar className="w-3 h-3 text-neutral-500" /> Check-out Date
                </span>
                <input
                  type="date"
                  required
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm font-semibold focus:outline-none cursor-pointer"
                />
              </div>

              <div className="p-3 bg-neutral-50 rounded-2xl border border-neutral-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-neutral-400 flex items-center gap-1 mb-1">
                    <Users className="w-3 h-3 text-neutral-500" /> Guests
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-neutral-900">{guests} Guests</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-7 h-7 rounded-full bg-white border border-neutral-200 flex items-center justify-center font-bold text-xs"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(20, g + 1))}
                    className="w-7 h-7 rounded-full bg-white border border-neutral-200 flex items-center justify-center font-bold text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Guest Contact Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Full Name (e.g. Arun Kumar)"
                  value={name}
                  minLength={2}
                  maxLength={80}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              <div>
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp (+91 98470 XXXXX)"
                  value={phone}
                  minLength={8}
                  maxLength={32}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              <div className="sm:col-span-2">
                <textarea
                  rows={2}
                  maxLength={1200}
                  placeholder="Special requests (e.g. campfire setup, BBQ, traditional Kerala breakfast, driver room)..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 rounded-2xl bg-neutral-50 border border-neutral-200 text-xs sm:text-sm focus:outline-none focus:ring-1 focus:ring-neutral-900 placeholder:text-neutral-400"
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Stay Summary & Submit Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-neutral-600">
                <span>Est. Total: <strong className="text-neutral-900 font-mono text-base">₹{estimatedTotal.toLocaleString('en-IN')}</strong> ({nights} Nights Stay)</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleWhatsAppInstant}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </button>

                <button
                  type="submit"
                  disabled={loading || nights <= 0}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#181d1a] hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit Enquiry'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </form>
        )}

      </div>
    </section>
  );
}
