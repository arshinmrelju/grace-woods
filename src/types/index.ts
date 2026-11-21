export interface VillaSpec {
  bedrooms: number;
  bathrooms: number;
  halls: number;
  kitchens: number;
  maxGuests: number;
  sqFt: number;
  plantationAcres: string;
}

export interface WayanadAttraction {
  name: string;
  time: string;
  category: string;
  description: string;
  image: string;
}

export interface GraceWoodData {
  name: string;
  tagline: string;
  location: string;
  fullAddress: string;
  coordinates: string;
  elevation: string;
  climate: string;
  phone: string;
  whatsapp: string;
  email: string;
  basePriceINR: number;
  baseGuestCount: number;
  extraGuestPriceINR: number;
  specs: VillaSpec;
  amenities: string[];
  description: string;
}
