'use client';

import React, { useState } from 'react';
import VillaHero from '@/components/VillaHero';
import VillaInteractiveExplorer from '@/components/VillaInteractiveExplorer';
import InteractiveStayCalculator from '@/components/InteractiveStayCalculator';
import GallerySection from '@/components/GallerySection';
import LocationSection from '@/components/LocationSection';
import BookingSection from '@/components/BookingSection';
import VillaFooter from '@/components/VillaFooter';
import BrandKitBookingModal from '@/components/BrandKitBookingModal';

export default function Home() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <main className="relative min-h-screen w-full bg-[#fbf9f5] text-[#1a1612] overflow-x-hidden selection:bg-amber-800 selection:text-white">
      {/* 1. INTRODUCTION: Interactive Living Hero Viewport with Hotspots, Scenes & Audio */}
      <VillaHero onOpenBooking={() => setIsBookingModalOpen(true)} />

      {/* 2. THE VILLA SPACES: Interactive Zone Explorer (Living Hall, Master Bed, Guest Rooms, Kitchen, Campfire, 4-Acre Trails) */}
      <VillaInteractiveExplorer />

      {/* 3. STAY CUSTOMIZER: Live Guest Slider, Nights Stepper, Add-ons & Instant Quote */}
      <InteractiveStayCalculator onOpenBooking={() => setIsBookingModalOpen(true)} />

      {/* 4. GALLERY: High-Resolution Curated Photos with Category Filters & Lightbox */}
      <GallerySection />

      {/* 5. LOCATION: Pulpally, Wayanad Attractions & Interactive 2-Day / 3-Day Itinerary Planner */}
      <LocationSection onOpenBooking={() => setIsBookingModalOpen(true)} />

      {/* 6. BOOKING: Inline Reservation Form with Firestore & WhatsApp */}
      <BookingSection />

      {/* 7. FOOTER: Official Brand Logo, Contacts & Directions */}
      <VillaFooter />

      {/* Modal Booking Form (Triggered across the page) */}
      <BrandKitBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </main>
  );
}
