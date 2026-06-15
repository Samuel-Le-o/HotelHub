export const ROOM_INVENTORY = [
  {
    id: 'rm-std',
    name: 'Superior Deluxe Room',
    category: 'Standard Room',
    price: 240,
    capacity: '2 Adults',
    img: 'https://images.unsplash.com/photo-1611891404114-5090bc24c32d?auto=format&fit=crop&w=800&q=80',
    desc: 'An elegant fusion of contemporary functionality and understated luxury, featuring custom Italian linens and courtyard views.',
    amenities: ['Free WiFi', 'Smart TV', 'Air Conditioning', 'Mini Bar']
  },
  {
    id: 'rm-exec',
    name: 'Executive Skyline Suite',
    category: 'Executive Room',
    price: 450,
    capacity: '3 Adults',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    desc: 'Expansive high-floor layout curated for high-profile travelers. Panoramic ocean vistas paired with private workspace nodes.',
    amenities: ['Free WiFi', 'Smart TV', 'Air Conditioning', 'Breakfast Included', 'Balcony', 'Lounge Access']
  },
  {
    id: 'rm-pres',
    name: 'The Royal Haven Presidential Sanctuary',
    category: 'Presidential Suite',
    price: 1850,
    capacity: '4 Adults',
    img: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80',
    desc: 'Our flagship architectural triumph. Complete with personal butler call mechanics, private plunge pool, and bulletproof security glass envelopes.',
    amenities: ['Free WiFi', 'Smart TV', 'Air Conditioning', 'Breakfast Included', 'Balcony', 'Mini Bar', 'Swimming Pool Access', 'Private Valet']
  }
];

export const DINING_EXPERIENCES = [
  { name: 'The Aurelia Crystal Room', type: 'Fine Dining Michelin Star', hours: '6:00 PM - 11:00 PM', desc: 'Sartorial gastronomic journeys highlighting global seasonal harvests paired with a 400-bottle vintage cellar configuration.', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80' },
  { name: 'The Meridian Rooftop Oasis', type: 'Lounge & Mixology Bar', hours: '4:00 PM - 2:00 AM', desc: 'Curated mixology menus framed against breathtaking 360-degree city skyline parameters.', img: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=600&q=80' }
];

export const HOTEL_TESTIMONIALS = [
  { guest: 'Sir Lawrence Carrington', status: 'Elite Ambassador Guest', review: 'The Presidential Sanctuary rivals any property in London or Dubai. The private check-in logistics were executed flawlessly.', rating: 5 },
  { guest: 'Charlotte Vance', status: 'Corporate Event Lead', review: 'Our annual executive congress ran with absolute operational precision. The business center staff anticipated every technical bottleneck.', rating: 5 }
];

export const MASTER_ANALYTICS = {
  occupancyRate: '88.4%',
  liveRevenue: 184900,
  pendingArrivals: 34,
  popularCategory: 'Presidential Sanctuary',
  revenueTimeline: [
    { month: 'Mar', gross: 142000 },
    { month: 'Apr', gross: 165000 },
    { month: 'May', gross: 184900 }
  ]
};