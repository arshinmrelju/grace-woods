'use client';

import React from 'react';
import { X, Star, Sparkles, MapPin } from 'lucide-react';
import { GUEST_STORIES } from '@/lib/data';

interface GuestStoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GuestStoriesModal({ isOpen, onClose }: GuestStoriesModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div 
        className="w-full max-w-xl bg-white/95 backdrop-blur-2xl rounded-3xl border border-white/80 shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 mb-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            <span className="text-xs uppercase tracking-widest font-semibold text-neutral-500">
              Verified Sanctuary Impressions
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 max-h-[60vh] overflow-y-auto no-scrollbar">
          {GUEST_STORIES.map((story, i) => (
            <div key={i} className="p-4 rounded-2xl bg-neutral-50/80 border border-neutral-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <img
                    src={story.avatar}
                    alt={story.guest}
                    className="w-9 h-9 rounded-full object-cover ring-2 ring-white"
                  />
                  <div>
                    <h4 className="text-sm font-medium text-neutral-900">{story.guest}</h4>
                    <p className="text-[11px] text-neutral-500 flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-emerald-700" />
                      <span>{story.villa} • {story.stayDate}</span>
                    </p>
                  </div>
                </div>
                <div className="flex text-amber-500 text-xs">
                  {Array.from({ length: story.rating }).map((_, r) => (
                    <Star key={r} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-neutral-600 italic leading-relaxed pt-1">
                "{story.quote}"
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs text-neutral-500">
          <span className="flex items-center gap-1.5 text-emerald-800 font-medium">
            <Sparkles className="w-3.5 h-3.5" /> 100% Verified Private Sanctuary Stays
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-full bg-[#18241a] text-white hover:bg-neutral-800 transition-colors text-xs font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
