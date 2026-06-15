// Mock data and utilities for frontend demonstration
// Replace these with real API calls when connecting to your backend

export interface Hotel {
  id: string;
  name: string;
  destination: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  available: boolean;
  facilities: string[];
}

export interface Transport {
  id: string;
  name: string;
  type: string;
  destination: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  available: boolean;
  features: string[];
}

export interface Package {
  id: string;
  name: string;
  destinations: string[];
  duration: number;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  includes: string[];
}

export interface Booking {
  id: string;
  type: 'hotel' | 'transport' | 'package';
  name: string;
  destination: string;
  checkIn?: string;
  checkOut?: string;
  date?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  amount: number;
}

// Mock Hotels
export const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'Mountain View Hotel Naran',
    destination: 'naran',
    price: 8500,
    rating: 4.5,
    reviews: 128,
    image: 'https://images.unsplash.com/photo-1629996628328-a35ab39c5e14',
    available: true,
    facilities: ['Free WiFi', 'Breakfast', 'Mountain View', 'Parking', 'Restaurant', 'Heating']
  },
  {
    id: '2',
    name: 'Lake View Inn Naran',
    destination: 'naran',
    price: 6500,
    rating: 4.2,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1629996628328-a35ab39c5e14',
    available: true,
    facilities: ['WiFi', 'Lake View', 'Parking', '24/7 Service']
  },
  {
    id: '3',
    name: 'Hunza Serena Inn',
    destination: 'hunza',
    price: 12000,
    rating: 4.7,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1629996628328-a35ab39c5e14',
    available: true,
    facilities: ['Restaurant', 'Spa', 'Valley View', 'Room Service', 'WiFi', 'Heating']
  },
  {
    id: '4',
    name: 'Eagle Nest Hotel Hunza',
    destination: 'hunza',
    price: 9500,
    rating: 4.4,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1629996628328-a35ab39c5e14',
    available: true,
    facilities: ['WiFi', 'Restaurant', 'Balcony', 'Mountain View', 'Parking']
  },
  {
    id: '5',
    name: 'Shangrila Resort Skardu',
    destination: 'skardu',
    price: 15000,
    rating: 4.8,
    reviews: 245,
    image: 'https://images.unsplash.com/photo-1629996628328-a35ab39c5e14',
    available: true,
    facilities: ['Lake View', 'Restaurant', 'WiFi', 'Heating', 'Spa', 'Room Service']
  }
];

// Mock Transport
export const mockTransport: Transport[] = [
  {
    id: '1',
    name: 'Toyota Land Cruiser - Experienced Driver',
    type: '4x4',
    destination: 'naran',
    price: 15000,
    rating: 4.8,
    reviews: 95,
    image: 'https://images.unsplash.com/photo-1633991333091-0a171af02285',
    available: true,
    features: ['Off-road capable', 'Seats 6', 'Licensed driver', 'Fuel included', 'AC']
  },
  {
    id: '2',
    name: 'Jeep Wrangler - Mountain Expert',
    type: 'Off-road',
    destination: 'naran',
    price: 12000,
    rating: 4.6,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1633991333091-0a171af02285',
    available: true,
    features: ['Off-road', 'Seats 5', 'Experienced driver', 'Fuel included']
  },
  {
    id: '3',
    name: 'Land Cruiser V8 - Hunza Tours',
    type: '4x4',
    destination: 'hunza',
    price: 18000,
    rating: 4.9,
    reviews: 132,
    image: 'https://images.unsplash.com/photo-1633991333091-0a171af02285',
    available: true,
    features: ['Luxury 4x4', 'Seats 7', 'Professional guide', 'Fuel & tolls included', 'AC']
  },
  {
    id: '4',
    name: 'Coaster Bus - Group Tours',
    type: 'Bus',
    destination: 'skardu',
    price: 35000,
    rating: 4.5,
    reviews: 67,
    image: 'https://images.unsplash.com/photo-1633991333091-0a171af02285',
    available: true,
    features: ['Seats 25', 'Professional driver', 'AC', 'Comfortable seating', 'Fuel included']
  }
];

// Mock Packages
export const mockPackages: Package[] = [
  {
    id: '1',
    name: '5-Day Naran Valley Tour',
    destinations: ['Naran', 'Saif-ul-Malook', 'Babusar Top'],
    duration: 5,
    price: 45000,
    rating: 4.7,
    reviews: 89,
    image: 'https://images.unsplash.com/photo-1750652885192-8d92d8cc5486',
    includes: ['Hotel accommodation', 'Transport', '3 meals daily', 'Tour guide', 'Entry fees']
  },
  {
    id: '2',
    name: '7-Day Hunza Valley Experience',
    destinations: ['Hunza', 'Karimabad', 'Altit Fort', 'Baltit Fort', 'Attabad Lake'],
    duration: 7,
    price: 65000,
    rating: 4.9,
    reviews: 156,
    image: 'https://images.unsplash.com/photo-1715338385730-2329158cf659',
    includes: ['Luxury hotels', '4x4 transport', 'All meals', 'Local guide', 'Activities', 'Entry fees']
  },
  {
    id: '3',
    name: '6-Day Skardu Adventure',
    destinations: ['Skardu', 'Shigar', 'Deosai Plains', 'Sheosar Lake'],
    duration: 6,
    price: 55000,
    rating: 4.8,
    reviews: 123,
    image: 'https://images.unsplash.com/photo-1627670477078-522cecf4fdfd',
    includes: ['Hotel & camping', 'Transport', 'Meals', 'Trek guide', 'Equipment', 'Permits']
  }
];

// Mock User Bookings
export const mockUserBookings: Booking[] = [
  {
    id: '1',
    type: 'hotel',
    name: 'Mountain View Hotel Naran',
    destination: 'Naran',
    checkIn: '2025-12-15',
    checkOut: '2025-12-18',
    status: 'confirmed',
    amount: 25500
  },
  {
    id: '2',
    type: 'transport',
    name: '4x4 Land Cruiser',
    destination: 'Hunza',
    date: '2025-12-20',
    status: 'pending',
    amount: 15000
  },
  {
    id: '3',
    type: 'package',
    name: '5-Day Naran Valley Tour',
    destination: 'Naran',
    checkIn: '2026-01-10',
    checkOut: '2026-01-15',
    status: 'confirmed',
    amount: 45000
  }
];

// Mock Reviews
export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export const mockReviews: Review[] = [
  {
    id: '1',
    userId: 'user1',
    userName: 'Ahmad Khan',
    rating: 5,
    comment: 'Excellent service and beautiful views! The hotel staff was very accommodating and the location is perfect for exploring Naran.',
    date: '2025-11-20',
    verified: true
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Sara Ahmed',
    rating: 4,
    comment: 'Great experience overall. The driver was very experienced and knew all the best spots. Highly recommended!',
    date: '2025-11-18',
    verified: true
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Ali Raza',
    rating: 5,
    comment: 'Best tour package ever! Everything was well organized and the guide was very knowledgeable about the area.',
    date: '2025-11-15',
    verified: true
  }
];

// Utility function to filter items by destination
export function filterByDestination<T extends { destination: string }>(
  items: T[],
  destination: string
): T[] {
  if (!destination) return items;
  return items.filter(item => item.destination === destination);
}

// Utility function to filter by price range
export function filterByPriceRange<T extends { price: number }>(
  items: T[],
  minPrice: number,
  maxPrice: number
): T[] {
  return items.filter(item => item.price >= minPrice && item.price <= maxPrice);
}

// Utility function to filter by rating
export function filterByRating<T extends { rating: number }>(
  items: T[],
  minRating: number
): T[] {
  if (minRating === 0) return items;
  return items.filter(item => item.rating >= minRating);
}

// Combined search function
export function searchItems(
  destination: string = '',
  type: 'hotel' | 'transport' | 'package' | 'all' = 'all',
  minPrice: number = 0,
  maxPrice: number = 100000,
  minRating: number = 0
) {
  let results: any[] = [];

  if (type === 'hotel' || type === 'all') {
    results = [...results, ...mockHotels.map(h => ({ ...h, type: 'hotel' }))];
  }
  if (type === 'transport' || type === 'all') {
    results = [...results, ...mockTransport.map(t => ({ ...t, type: 'transport' }))];
  }
  if (type === 'package' || type === 'all') {
    results = [...results, ...mockPackages.map(p => ({ ...p, type: 'package', destination: p.destinations[0].toLowerCase() }))];
  }

  // Apply filters
  if (destination) {
    results = results.filter(item => item.destination === destination);
  }

  results = results.filter(item => 
    item.price >= minPrice && 
    item.price <= maxPrice &&
    item.rating >= minRating
  );

  return results;
}

// Mock function to simulate API call delay
export function simulateAPICall<T>(data: T, delay: number = 500): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
}
