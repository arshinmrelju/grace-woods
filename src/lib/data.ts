export interface GraceWoodData {
  name: string;
  tagline: string;
  subheading: string;
  location: string;
  district: string;
  state: string;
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
  specs: {
    bedrooms: number;
    bathrooms: number;
    halls: number;
    kitchens: number;
    maxGuests: number;
    sqFt: number;
    plantationAcres: string;
  };
  amenities: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export const GRACE_WOOD_INFO: GraceWoodData = {
  name: 'Grace Wood Service Villa',
  tagline: 'Private Plantation Villa in Pulpally, Wayanad',
  subheading: 'An exclusive 3-bedroom private estate set amidst a 4-acre coffee and spice plantation. Perfect for families and groups seeking tranquility, campfires, and authentic Kerala hospitality.',
  location: 'Pulpally, Wayanad',
  district: 'Wayanad',
  state: 'Kerala',
  fullAddress: 'Grace Wood Service Villa, Near Pulpally Town, Wayanad, Kerala 673579',
  coordinates: '11°48′N 76°10′E',
  elevation: '820m Above Sea Level',
  climate: '21°C • Refreshing Mountain Mist',
  phone: '+91 98470 12345',
  whatsapp: '919847012345',
  email: 'gracewoodvilla@gmail.com',
  basePriceINR: 12000,
  baseGuestCount: 8,
  extraGuestPriceINR: 1000,
  specs: {
    bedrooms: 3,
    bathrooms: 2, // 1 attached, 1 common
    halls: 1,
    kitchens: 1,
    maxGuests: 15,
    sqFt: 2400,
    plantationAcres: '4 Acres Private Coffee & Spice Estate',
  },
  amenities: [
    {
      title: 'Exclusive Entire Villa',
      description: 'You get the entire private villa to yourselves — no sharing with strangers. Complete privacy for your family or friend group.',
      icon: 'Home',
    },
    {
      title: 'Evening Campfire & BBQ',
      description: 'Gather around a dedicated stone campfire hearth under clear Wayanad starry skies with barbecue setup.',
      icon: 'Flame',
    },
    {
      title: '4-Acre Coffee & Spice Walk',
      description: 'Direct access to peaceful private walking trails through Robusta coffee bushes, black pepper vines, and areca palms.',
      icon: 'TreePine',
    },
    {
      title: 'Kerala Home-Cooked Food',
      description: 'Authentic local Wayanad breakfast, lunch, and dinner prepared freshly by our resident cook upon request.',
      icon: 'Utensils',
    },
    {
      title: 'Fully Equipped Kitchen',
      description: 'Includes refrigerator, gas stove, cooking utensils, and dining ware for guests who prefer self-cooking.',
      icon: 'Coffee',
    },
    {
      title: 'Workation Ready',
      description: 'High-speed Wi-Fi, 24/7 power backup inverter, and peaceful nature views for remote work.',
      icon: 'Wifi',
    },
  ],
};

export const VILLA_GALLERY = [
  {
    id: '1',
    title: 'Grace Wood Villa Surrounded by Mist',
    category: 'Villa & Grounds',
    url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1600&auto=format&fit=crop',
    caption: 'The secluded plantation villa enveloped in morning mountain fog.',
  },
  {
    id: '2',
    title: 'Spacious Family Living Hall',
    category: 'Interiors',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    caption: 'Comfortable sofa seating, smart TV, dining space, and open forest airflow.',
  },
  {
    id: '3',
    title: 'Comfortable King Bedroom with Balcony View',
    category: 'Bedrooms',
    url: 'https://images.unsplash.com/photo-1540518614846-7ede433c4b4f?q=80&w=1200&auto=format&fit=crop',
    caption: 'Solid wooden king beds with fresh linen and large windows overlooking green coffee plants.',
  },
  {
    id: '4',
    title: 'Night Campfire & Barbecue Hearth',
    category: 'Experiences',
    url: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=1200&auto=format&fit=crop',
    caption: 'Warm embers, acoustic music, and starry Wayanad skies.',
  },
  {
    id: '5',
    title: 'Private 4-Acre Plantation Trails',
    category: 'Plantation',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1200&auto=format&fit=crop',
    caption: 'Private morning walks through pepper vines, coffee flowers, and fruit trees.',
  },
  {
    id: '6',
    title: 'Fresh Traditional Kerala Breakfast',
    category: 'Dining',
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop',
    caption: 'Freshly made Appam with vegetable stew and Kerala coffee prepared on request.',
  },
];

export const WAYANAD_ATTRACTIONS = [
  {
    name: 'Kuruva Island (Kuruva Dweep)',
    time: '15 Mins (9 km)',
    category: 'Bamboo Rafting & River Island',
    description: 'A 950-acre protected river island on the Kabini River with dense evergreen bamboo groves and calm streams.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Muthanga & Tholpetty Wildlife',
    time: '25 Mins (18 km)',
    category: 'Jungle Elephant Jeep Safari',
    description: 'Spot wild Asian elephants, spotted deer, bison (gaur), and peacocks on an open-top forest safari.',
    image: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Kabini River & Bairakuppa View',
    time: '10 Mins (5 km)',
    category: 'Scenic Riverfront Sunset Point',
    description: 'Quiet riverbanks marking the Karnataka-Kerala border, famous for serene sunsets and migratory water birds.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Historic Seetha Devi Temple, Pulpally',
    time: '5 Mins (2 km)',
    category: 'Heritage & Pilgrimage',
    description: 'An ancient temple with legendary links to the Ramayana, surrounded by sacred temple ponds and banyan trees.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop',
  },
  {
    name: 'Banasura Sagar Dam',
    time: '45 Mins (32 km)',
    category: 'Speedboating & Mountain Peaks',
    description: 'The largest earthen dam in India with speedboating amidst mist-shrouded mountain islands.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop',
  },
];
