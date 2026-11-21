'use client';

import React from 'react';
import { EXPERIENCES, RESORT_STATS } from '@/lib/data';
import { Droplets, Utensils, Sparkles, Compass, ShieldCheck } from 'lucide-react';

const iconMap: { [key: string]: React.ElementType } = {
  Droplets,
  Utensils,
  Sparkles,
  Compass,
};

export default function ExperienceSection() {
  return (
    <section id="experiences" className="w-full max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* High-Level Resort Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-20">
        {RESORT_STATS.map((stat, i) => (
          <div
            key={i}
            className="p-6 rounded-3xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between"
          >
            <span className="text-3xl sm:text-4xl font-serif font-medium text-neutral-900 tracking-tight">
              {stat.value}
            </span>
            <div className="mt-3">
              <h4 className="text-xs font-semibold text-neutral-800 uppercase tracking-wider">
                {stat.label}
              </h4>
              <p className="text-[11px] text-neutral-500 mt-0.5">
                {stat.subtext}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Narrative & Experiences Showcase */}
      <div className="rounded-[2.5rem] bg-[#18241a] text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl">
        {/* Background glow and subtle mountain silhouette */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-300 text-xs font-medium tracking-wide mb-4 border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Highland Rituals & Living</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal tracking-tight">
            Immersion in silence, mist, and architectural grace.
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Grace Wood was envisioned not simply as private accommodation, but as a sanctuary for renewal. Here, the boundaries between the interior haven and the ancient pine canopy dissolve.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERIENCES.map((exp, i) => {
            const Icon = iconMap[exp.icon] || Sparkles;
            return (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:bg-white/10 transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-400/30">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-medium text-white mb-2">{exp.title}</h3>
                <p className="text-xs text-neutral-400 leading-relaxed">{exp.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
