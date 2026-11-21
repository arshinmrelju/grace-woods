'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, Users, Phone, User, Check, AlertCircle, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { NORDIC_LODGES, NordicLodge } from '@/lib/data';
import { submitBookingEnquiry } from '@/lib/firebase';

interface NordicBookingFlowProps {
  isOpen: boolean;
  onClose: () => void;
  initialLodge?: NordicLodge | null;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
}

export default function NordicBookingFlow({
  isOpen,
  onClose,
  initialLodge,
  initialCheckIn = '',
  initialCheckOut = '',
  initialGuests = 2,
}: NordicBookingFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedLodge, setSelectedLodge] = useState<NordicLodge>(initialLodge || NORDIC_LODGES[0]);

  // Form Fields
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(initialCheckOut);
  const [guests, setGuests] = useState(initialGuests);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);

  // Set default dates if empty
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
    if (initialLodge) {
      setSelectedLodge(initialLodge);
    }
  }, [initialLodge]);

  if (!isOpen) return null;

  // Nights calculation
  const nights = (checkIn && checkOut && checkOut > checkIn)
    ? Math.max(1, Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24)))
    : 0;

  const estimatedTotal = nights * selectedLodge.pricePerNight;

  const handleProceedToStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setError('Please select valid arrival and departure dates.');
      return;
    }
    setStep(2);
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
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
        villaId: selectedLodge.id,
        villaName: selectedLodge.name,
      });

      if (!result.success) {
        setError(result.error || 'Failed to submit sanctuary enquiry.');
      } else {
        setConfirmationId(result.id!);
        setStep(3);
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setName('');
    setPhone('');
    setMessage('');
    setConfirmationId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md transition-opacity">
      <div 
        className="relative w-full max-w-xl bg-[#f5f2eb] rounded-3xl sm:rounded-[2.5rem] border border-[#131d16]/10 shadow-2xl overflow-hidden text-[#131d16] animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="px-6 py-5 border-b border-[#131d16]/10 flex items-center justify-between bg-white/50">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest uppercase text-neutral-500">
            <span className="w-2 h-2 rounded-full bg-[#9e5a32]"></span>
            <span>
              {step === 1 && 'Step 1 of 2: Dates & Pavilion'}
              {step === 2 && 'Step 2 of 2: Guest Details'}
              {step === 3 && 'Sanctuary Confirmed'}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-[#131d16] hover:bg-neutral-200/50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto no-scrollbar">
          
          {/* STEP 1: Pavilion & Date Selection */}
          {step === 1 && (
            <form onSubmit={handleProceedToStep2} className="space-y-6">
              <div>
                <h3 className="text-2xl font-serif font-normal text-[#131d16]">
                  Select your retreat
                </h3>
                <p className="text-xs text-neutral-500 font-light mt-1">
                  Choose your preferred timber pavilion and stay duration.
                </p>
              </div>

              {/* Pavilion Chooser */}
              <div className="space-y-2">
                {NORDIC_LODGES.map((lodge) => (
                  <div
                    key={lodge.id}
                    onClick={() => setSelectedLodge(lodge)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                      selectedLodge.id === lodge.id
                        ? 'bg-white border-[#131d16] shadow-sm'
                        : 'bg-white/40 border-[#131d16]/10 hover:bg-white/70'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={lodge.heroImage}
                        alt={lodge.name}
                        className="w-14 h-14 rounded-xl object-cover"
                      />
                      <div>
                        <div className="font-serif text-sm font-medium text-neutral-900">
                          {lodge.name}
                        </div>
                        <div className="text-[11px] font-mono text-neutral-500">
                          {lodge.specs.guests} Guests • {lodge.specs.sqFt} sq ft
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-serif font-medium text-neutral-900">
                        ${lodge.pricePerNight}
                      </div>
                      <div className="text-[10px] font-mono text-neutral-400">/ night</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Date Inputs */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-white rounded-2xl border border-[#131d16]/10">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">
                    Arrival
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                  />
                </div>
                <div className="p-3 bg-white rounded-2xl border border-[#131d16]/10">
                  <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-1">
                    Departure
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full bg-transparent text-sm font-medium focus:outline-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Guest Count */}
              <div className="p-3 bg-white rounded-2xl border border-[#131d16]/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block">
                    Party Size
                  </span>
                  <span className="text-sm font-medium text-neutral-800">
                    {guests} {guests === 1 ? 'Guest' : 'Guests'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-semibold hover:bg-neutral-200"
                  >
                    -
                  </button>
                  <span className="w-6 text-center text-xs font-mono font-semibold">{guests}</span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(selectedLodge.specs.guests, g + 1))}
                    className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-semibold hover:bg-neutral-200"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Stay Summary */}
              {nights > 0 && (
                <div className="flex items-center justify-between py-2 px-1 text-xs font-mono text-neutral-600 border-t border-[#131d16]/10">
                  <span>{nights} Nights x ${selectedLodge.pricePerNight}</span>
                  <span className="font-semibold text-neutral-900">${estimatedTotal.toLocaleString()} USD</span>
                </div>
              )}

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={nights <= 0}
                className="w-full py-4 rounded-full bg-[#131d16] hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
              >
                <span>Continue to Guest Details</span>
                <ArrowRight className="w-4 h-4 text-[#9e5a32]" />
              </button>
            </form>
          )}

          {/* STEP 2: Guest Details */}
          {step === 2 && (
            <form onSubmit={handleFinalSubmit} className="space-y-6">
              <div>
                <h3 className="text-2xl font-serif font-normal text-[#131d16]">
                  Guest information
                </h3>
                <p className="text-xs text-neutral-500 font-light mt-1">
                  Our private concierge will contact you to curate your arrival.
                </p>
              </div>

              {/* Selected Dates Summary Badge */}
              <div className="p-3 rounded-xl bg-white/70 border border-[#131d16]/10 text-xs text-neutral-600 flex items-center justify-between">
                <div>
                  <strong className="text-neutral-900">{selectedLodge.name}</strong> • {checkIn} to {checkOut} ({nights} nights)
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[#9e5a32] underline text-[11px] font-mono hover:text-neutral-900"
                >
                  Edit
                </button>
              </div>

              {/* Name */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-1.5">
                  Full Name (2-80 characters)
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eleanor Vance"
                  value={name}
                  minLength={2}
                  maxLength={80}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-3.5 rounded-2xl bg-white border border-[#131d16]/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#131d16] text-neutral-800 placeholder:text-neutral-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-1.5">
                  Phone / WhatsApp (8-32 digits)
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 234-5678"
                  value={phone}
                  minLength={8}
                  maxLength={32}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3.5 rounded-2xl bg-white border border-[#131d16]/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#131d16] text-neutral-800 placeholder:text-neutral-400"
                />
              </div>

              {/* Special Requests */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 block mb-1.5">
                  Arrival notes or dietary preferences (Optional)
                </label>
                <textarea
                  rows={3}
                  maxLength={1200}
                  placeholder="Helicopter transfer, dietary notes, private sauna setup..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-2xl bg-white border border-[#131d16]/10 text-sm focus:outline-none focus:ring-1 focus:ring-[#131d16] text-neutral-800 placeholder:text-neutral-400"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-4 rounded-full border border-[#131d16]/20 text-neutral-700 text-xs font-semibold uppercase hover:bg-neutral-100 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-4 rounded-full bg-[#131d16] hover:bg-neutral-800 text-white text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                >
                  {loading ? (
                    <span>Submitting Enquiry...</span>
                  ) : (
                    <span>Request Sanctuary Reservation</span>
                  )}
                </button>
              </div>

              <p className="text-[11px] text-center text-neutral-400 font-mono">
                No prepayment charged. Write-only request strictly validated via Firestore.
              </p>
            </form>
          )}

          {/* STEP 3: Confirmation */}
          {step === 3 && (
            <div className="py-8 text-center flex flex-col items-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Check className="w-7 h-7" />
              </div>

              <h3 className="text-3xl font-serif font-normal text-neutral-900">
                Reservation Enquiry Received
              </h3>

              <p className="text-sm text-neutral-600 max-w-md font-light leading-relaxed">
                Thank you, <strong className="text-neutral-800">{name}</strong>. Your request for <strong className="text-neutral-800">{selectedLodge.name}</strong> from {checkIn} to {checkOut} has been registered.
              </p>

              {confirmationId && (
                <div className="p-3 rounded-xl bg-neutral-100 font-mono text-xs text-neutral-600">
                  Reference: <strong className="text-neutral-900">{confirmationId}</strong>
                </div>
              )}

              <p className="text-xs text-neutral-500 max-w-sm">
                Our resident host will reach out via <strong className="text-neutral-700">{phone}</strong> within 2 hours to confirm your arrival.
              </p>

              <button
                onClick={handleReset}
                className="mt-4 px-8 py-3.5 rounded-full bg-[#131d16] text-white text-xs font-semibold tracking-wider uppercase hover:bg-neutral-800 transition-colors"
              >
                Return to Sanctuary
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
