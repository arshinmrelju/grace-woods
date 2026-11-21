'use client';

import React, { useState } from 'react';
import { X, Calendar, Users, Phone, User, Check, AlertCircle, ArrowUpRight, MessageCircle } from 'lucide-react';
import { GRACE_WOOD_INFO } from '@/lib/data';
import { submitBookingEnquiry } from '@/lib/firebase';

interface BrandKitBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BrandKitBookingModal({
  isOpen,
  onClose,
}: BrandKitBookingModalProps) {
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

  if (!isOpen) return null;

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
        message: `[MODAL INQUIRY - GRACE WOOD PULPALLY] ${message}`.trim(),
        villaId: 'grace-wood-pulpally',
        villaName: 'Grace Wood Service Villa, Pulpally Wayanad',
      });

      if (!result.success) {
        setError(result.error || 'Failed to submit inquiry.');
      } else {
        setConfirmationId(result.id!);
      }
    } catch (err: any) {
      setError(err?.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Grace Wood Service Villa, I want to reserve the private villa in Pulpally from ${checkIn} to ${checkOut} for ${guests} guests. My name is ${name || 'Guest'}.`
    );
    window.open(`https://wa.me/${GRACE_WOOD_INFO.whatsapp}?text=${text}`, '_blank');
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setMessage('');
    setConfirmationId(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div 
        className="w-full max-w-lg bg-white rounded-[32px] border border-neutral-100 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-neutral-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 block">
              Pulpally, Wayanad • Entire Villa
            </span>
            <h3 className="text-lg font-semibold text-neutral-900">{GRACE_WOOD_INFO.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {confirmationId ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <Check className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-900">Enquiry Received</h4>
              <p className="text-xs text-neutral-600 max-w-sm mx-auto">
                Thank you, <strong>{name}</strong>. Our host in Pulpally will contact you directly at <strong>{phone}</strong> within 2 hours.
              </p>
              <div className="text-xs font-mono bg-neutral-100 p-2.5 rounded-xl text-neutral-600 max-w-xs mx-auto">
                Reference: <strong className="text-neutral-900">{confirmationId}</strong>
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={handleWhatsApp}
                  className="px-6 py-2.5 rounded-full bg-emerald-600 text-white text-xs font-medium hover:bg-emerald-700 transition-colors flex items-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </button>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 rounded-full bg-[#181d1a] text-white text-xs font-medium hover:bg-neutral-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-medium text-neutral-600 block mb-1">
                    Check-In Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-medium text-neutral-600 block mb-1">
                    Check-Out Date
                  </label>
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-900"
                  />
                </div>
              </div>

              {/* Guest Count */}
              <div>
                <label className="text-[11px] font-medium text-neutral-600 block mb-1">
                  Number of Guests ({guests} Guests)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={15}
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full accent-neutral-900"
                  />
                  <span className="text-xs font-mono font-semibold px-2.5 py-1 bg-neutral-100 rounded-lg">
                    {guests}
                  </span>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="text-[11px] font-medium text-neutral-600 block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Arun Kumar"
                  value={name}
                  minLength={2}
                  maxLength={80}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="text-[11px] font-medium text-neutral-600 block mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98470 XXXXX"
                  value={phone}
                  minLength={8}
                  maxLength={32}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-[11px] font-medium text-neutral-600 block mb-1">
                  Special Requests (Campfire, Food, BBQ)
                </label>
                <textarea
                  rows={2}
                  maxLength={1200}
                  placeholder="Campfire setup, Kerala dinner, sight-seeing assistance..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-900 placeholder:text-neutral-400"
                />
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl bg-[#181d1a] hover:bg-neutral-800 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Send Inquiry'}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
