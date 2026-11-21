'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, Phone, User, MessageSquare, CheckCircle2, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';
import { submitBookingEnquiry, isFirebaseConfigured } from '@/lib/firebase';
import { SIGNATURE_VILLAS } from '@/lib/data';
import { Villa } from '@/types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialVilla?: Villa | null;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export default function BookingModal({
  isOpen,
  onClose,
  initialVilla,
  initialCheckIn = '',
  initialCheckOut = '',
  initialGuests = 2,
}: BookingModalProps) {
  const [selectedVilla, setSelectedVilla] = useState<Villa>(initialVilla || SIGNATURE_VILLAS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{ id: string; isDemo: boolean } | null>(null);

  // Initialize dates with reasonable defaults if empty
  useEffect(() => {
    if (!checkIn) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 2);
      setCheckIn(tomorrow.toISOString().split('T')[0]);
    }
    if (!checkOut) {
      const dayAfter = new Date();
      dayAfter.setDate(dayAfter.getDate() + 5);
      setCheckOut(dayAfter.toISOString().split('T')[0]);
    }
  }, [checkIn, checkOut]);

  useEffect(() => {
    if (initialVilla) {
      setSelectedVilla(initialVilla);
    }
  }, [initialVilla]);

  if (!isOpen) return null;

  // Calculate nights
  const nights = (checkIn && checkOut && checkOut > checkIn)
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  const estimatedTotal = nights * selectedVilla.pricePerNight;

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
        message,
        villaId: selectedVilla.id,
        villaName: selectedVilla.name,
      });

      if (!result.success) {
        setError(result.error || 'Failed to submit booking enquiry.');
      } else {
        setSuccessInfo({ id: result.id!, isDemo: Boolean(result.isDemo) });
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSuccessInfo(null);
    setName('');
    setPhone('');
    setMessage('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/40 backdrop-blur-md transition-all">
      <div 
        className="relative w-full max-w-2xl bg-white/90 backdrop-blur-2xl rounded-3xl sm:rounded-[2.5rem] border border-white/80 shadow-[0_30px_70px_rgba(0,0,0,0.2)] overflow-hidden transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-100 bg-white/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500">
              Grace Wood Sanctuary Reservation
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto no-scrollbar">
          {successInfo ? (
            /* Success State */
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 ring-8 ring-emerald-50">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-serif font-medium text-neutral-900 mb-2">
                Enquiry Received with Grace
              </h3>
              <p className="text-sm text-neutral-600 max-w-md mx-auto mb-6">
                Thank you, <strong className="text-neutral-800">{name}</strong>. Our private concierge team has received your dates for <strong className="text-neutral-800">{selectedVilla.name}</strong> and will call you at <strong className="text-neutral-800">{phone}</strong> within 2 hours.
              </p>

              {/* Booking Summary Box */}
              <div className="w-full max-w-md bg-neutral-50/80 rounded-2xl p-4 border border-neutral-200/60 text-left text-xs text-neutral-600 space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-neutral-400">Reference:</span>
                  <span className="font-mono font-semibold text-neutral-800">{successInfo.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Stay Duration:</span>
                  <span className="font-medium text-neutral-800">{checkIn} → {checkOut} ({nights} nights)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Guests:</span>
                  <span className="font-medium text-neutral-800">{guests} guests</span>
                </div>
                <div className="flex justify-between border-t border-neutral-200/50 pt-2 font-semibold">
                  <span className="text-neutral-500">Estimated Total:</span>
                  <span className="text-emerald-800">${estimatedTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Firestore Info Badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs mb-6 bg-emerald-50 text-emerald-800 border border-emerald-200/70">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {successInfo.isDemo ? (
                  <span>Demo Mode Active: Stored in browser memory. Live Firestore configured via .env.local</span>
                ) : (
                  <span>Verified: Stored directly in Cloud Firestore enquiries collection</span>
                )}
              </div>

              <button
                onClick={handleReset}
                className="px-8 py-3 rounded-full bg-[#18241a] text-white text-sm font-medium hover:bg-neutral-800 transition-all shadow-md"
              >
                Close & Explore More
              </button>
            </div>
          ) : (
            /* Reservation Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Selected Villa Banner */}
              <div className="relative rounded-2xl overflow-hidden bg-neutral-900 text-white p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="relative z-10">
                  <span className="text-[10px] uppercase tracking-wider text-emerald-300 font-semibold">
                    Signature Forest Retreat
                  </span>
                  <h4 className="text-xl font-serif font-medium">{selectedVilla.name}</h4>
                  <p className="text-xs text-neutral-300">{selectedVilla.location} • {selectedVilla.specs.bedrooms} Beds • Up to {selectedVilla.specs.maxGuests} Guests</p>
                </div>
                <div className="relative z-10 flex sm:flex-col items-baseline sm:items-end justify-between w-full sm:w-auto">
                  <span className="text-2xl font-light">${selectedVilla.pricePerNight}</span>
                  <span className="text-[11px] text-neutral-400">per night</span>
                </div>
                {/* Background image overlay */}
                <div className="absolute inset-0 opacity-30 mix-blend-overlay">
                  <img src={selectedVilla.lighting?.day || selectedVilla.heroImage || selectedVilla.gallery[0]} alt="" className="w-full h-full object-cover" />
                </div>
              </div>

              {/* Villa Switcher */}
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {SIGNATURE_VILLAS.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVilla(v)}
                    className={`px-3 py-1.5 text-xs rounded-full whitespace-nowrap transition-all border ${
                      selectedVilla.id === v.id
                        ? 'bg-[#18241a] text-white border-[#18241a] shadow-sm'
                        : 'bg-white/70 text-neutral-600 border-neutral-200/80 hover:bg-white'
                    }`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>

              {/* Error Alert */}
              {error && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Form Fields Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Check-In */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 text-neutral-800"
                  />
                </div>

                {/* Check-Out */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 text-neutral-800"
                  />
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-neutral-500" />
                    Guest Name (2-80 chars)
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor Vance"
                    value={name}
                    minLength={2}
                    maxLength={80}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 text-neutral-800 placeholder:text-neutral-400"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-neutral-500" />
                    Phone / WhatsApp Number
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (555) 234-5678"
                    value={phone}
                    minLength={8}
                    maxLength={32}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 text-neutral-800 placeholder:text-neutral-400"
                  />
                </div>

                {/* Number of Guests */}
                <div className="sm:col-span-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-medium text-neutral-700 flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-neutral-500" />
                      Number of Guests (1 to 30)
                    </label>
                    <span className="text-xs font-semibold text-neutral-800">{guests} Guests</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min={1}
                      max={Math.max(selectedVilla.specs.maxGuests, 12)}
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full accent-[#18241a] cursor-pointer"
                    />
                    <span className="text-xs px-3 py-1 bg-neutral-100 rounded-lg font-mono font-medium text-neutral-700">
                      {guests}
                    </span>
                  </div>
                </div>

                {/* Special Requests */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />
                    Special Requests or Dietary Preferences (Optional)
                  </label>
                  <textarea
                    rows={2}
                    maxLength={1200}
                    placeholder="Private helicopter transfer, dietary notes, wellness requests..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700/20 text-neutral-800 placeholder:text-neutral-400"
                  />
                </div>
              </div>

              {/* Stay Summary Bar */}
              <div className="p-4 rounded-2xl bg-neutral-50/90 border border-neutral-200/80 flex items-center justify-between">
                <div>
                  <span className="text-xs text-neutral-500 block">Est. Stay Duration</span>
                  <span className="text-sm font-semibold text-neutral-800">
                    {nights > 0 ? `${nights} Nights` : 'Select Dates'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs text-neutral-500 block">Estimated Investment</span>
                  <span className="text-lg font-serif font-semibold text-emerald-900">
                    {nights > 0 ? `$${estimatedTotal.toLocaleString()}` : '$0'}
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading || nights <= 0}
                className="w-full py-4 rounded-2xl bg-[#18241a] text-white text-sm font-medium hover:bg-neutral-800 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-neutral-900/10 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="inline-flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
                    </svg>
                    Confirming Sanctuary Availability...
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>Request Sanctuary Reservation</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-neutral-400">
                Write-only enquiry matching strict Firestore rules. No pre-payment required until confirmation.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
