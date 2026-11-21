'use client';

import React from 'react';
import { X, Trash2, ArrowUpRight, Bed, Bath, Maximize2, Sparkles } from 'lucide-react';
import { Villa } from '@/types';

interface SavedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedVillas: Villa[];
  onRemove: (id: string) => void;
  onSelectForBooking: (villa: Villa) => void;
}

export default function SavedDrawer({
  isOpen,
  onClose,
  savedVillas,
  onRemove,
  onSelectForBooking,
}: SavedDrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm transition-opacity">
      <div 
        className="w-full max-w-md h-full bg-white/95 backdrop-blur-2xl shadow-2xl flex flex-col justify-between border-l border-white/80 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-neutral-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <h3 className="font-serif text-lg font-medium text-neutral-900">
              Saved Sanctuaries ({savedVillas.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List of saved retreats */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          {savedVillas.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center text-center text-neutral-400">
              <Sparkles className="w-8 h-8 mb-2 text-neutral-300 stroke-[1.5]" />
              <p className="text-sm font-medium text-neutral-600">No sanctuaries saved yet</p>
              <p className="text-xs text-neutral-400 max-w-xs mt-1">
                Tap the bookmark button on any retreat in the hero or catalog to save it for quick comparison.
              </p>
            </div>
          ) : (
            savedVillas.map((villa) => (
              <div
                key={villa.id}
                className="group p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 hover:bg-white hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="flex gap-3">
                  <img
                    src={villa.heroImage || villa.lighting.day}
                    alt={villa.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h4 className="font-medium text-sm text-neutral-900 truncate">
                        {villa.name}
                      </h4>
                      <button
                        onClick={() => onRemove(villa.id)}
                        className="text-neutral-400 hover:text-red-500 p-1 transition-colors"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-[11px] text-neutral-500 truncate">{villa.location}</p>
                    <p className="text-xs font-semibold text-neutral-800 mt-2">
                      ${villa.pricePerNight} <span className="text-[10px] text-neutral-400 font-normal">/ night</span>
                    </p>
                  </div>
                </div>

                {/* Specs summary */}
                <div className="flex items-center gap-3 text-[11px] text-neutral-500 border-t border-neutral-100 pt-2">
                  <span className="flex items-center gap-1">
                    <Maximize2 className="w-3 h-3 text-neutral-400" />
                    {villa.specs.areaSqFt} sq ft
                  </span>
                  <span className="flex items-center gap-1">
                    <Bed className="w-3 h-3 text-neutral-400" />
                    {villa.specs.bedrooms} Beds
                  </span>
                  <span className="flex items-center gap-1">
                    <Bath className="w-3 h-3 text-neutral-400" />
                    {villa.specs.bathrooms} Baths
                  </span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onSelectForBooking(villa);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-[#18241a] text-white text-xs font-medium hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Reserve This Villa</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-neutral-100 bg-neutral-50/60 text-xs text-neutral-500 text-center">
          Saved retreats remain in your session for rapid comparison and reservation.
        </div>
      </div>
    </div>
  );
}
