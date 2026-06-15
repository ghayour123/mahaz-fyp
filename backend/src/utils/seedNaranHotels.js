const Hotel = require('../models/Hotel');

const naranHotels = [
  {
    name: 'Arcadian Riverside Hotel',
    destination: 'naran',
    pricePerNight: 18000,
    totalRooms: 40,
    availableRooms: 28,
    bookedRooms: 12,
    rating: 4.5,
    totalReviews: 45,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800'
    ],
    address: 'Naran Valley, Kaghan, Khyber Pakhtunkhwa',
    coordinates: { lat: 34.9036, lng: 73.6553 },
  },
  {
    name: 'Pine Park Hotel Naran',
    destination: 'naran',
    pricePerNight: 15000,
    totalRooms: 35,
    availableRooms: 20,
    bookedRooms: 15,
    rating: 4.3,
    totalReviews: 38,
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800'
    ],
    address: 'Main Road, Naran, Kaghan Valley',
    coordinates: { lat: 34.9100, lng: 73.6600 },
  },
  {
    name: 'Hotel One Naran',
    destination: 'naran',
    pricePerNight: 16500,
    totalRooms: 30,
    availableRooms: 18,
    bookedRooms: 12,
    rating: 4.2,
    totalReviews: 32,
    images: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800'
    ],
    address: 'Naran Bazaar, Kaghan Valley',
    coordinates: { lat: 34.9050, lng: 73.6580 },
  },
  {
    name: 'Mount Feast Hotel',
    destination: 'naran',
    pricePerNight: 12000,
    totalRooms: 25,
    availableRooms: 14,
    bookedRooms: 11,
    rating: 4.0,
    totalReviews: 28,
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800'
    ],
    address: 'Near Kunhar River, Naran',
    coordinates: { lat: 34.9080, lng: 73.6520 },
  },
  {
    name: 'River View Hotel Naran',
    destination: 'naran',
    pricePerNight: 10000,
    totalRooms: 22,
    availableRooms: 9,
    bookedRooms: 13,
    rating: 3.8,
    totalReviews: 25,
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800'
    ],
    address: 'Riverside Road, Naran Valley',
    coordinates: { lat: 34.9020, lng: 73.6530 },
  },
  {
    name: 'Demanchi Hotel',
    destination: 'naran',
    pricePerNight: 14000,
    totalRooms: 28,
    availableRooms: 17,
    bookedRooms: 11,
    rating: 4.1,
    totalReviews: 30,
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    ],
    address: 'Main Street, Naran Bazaar',
    coordinates: { lat: 34.9070, lng: 73.6560 },
  },
  {
    name: 'Falettis Grand Naran',
    destination: 'naran',
    pricePerNight: 22000,
    totalRooms: 45,
    availableRooms: 30,
    bookedRooms: 15,
    rating: 4.7,
    totalReviews: 52,
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f3f?w=800',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800'
    ],
    address: 'Premium Location, Naran Valley',
    coordinates: { lat: 34.9120, lng: 73.6620 },
  },
  {
    name: 'Northern Retreat Hotel',
    destination: 'naran',
    pricePerNight: 9500,
    totalRooms: 18,
    availableRooms: 6,
    bookedRooms: 12,
    rating: 3.9,
    totalReviews: 22,
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800'
    ],
    address: 'Quiet Area, Naran Valley',
    coordinates: { lat: 34.9000, lng: 73.6500 },
  },
  {
    name: 'Green Land Hotel Naran',
    destination: 'naran',
    pricePerNight: 8000,
    totalRooms: 20,
    availableRooms: 11,
    bookedRooms: 9,
    rating: 3.7,
    totalReviews: 20,
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
    ],
    address: 'Green Valley Road, Naran',
    coordinates: { lat: 34.9040, lng: 73.6540 },
  },
  {
    name: 'Snow Crest Lodges',
    destination: 'naran',
    pricePerNight: 13000,
    totalRooms: 26,
    availableRooms: 15,
    bookedRooms: 11,
    rating: 4.0,
    totalReviews: 27,
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'
    ],
    address: 'Mountain View Area, Naran',
    coordinates: { lat: 34.9110, lng: 73.6590 },
  },
];

const seedNaranHotels = async () => {
  try {
    const existingHotels = await Hotel.find({ destination: 'naran' });
    if (existingHotels.length > 0) {
      console.log('Naran hotels already exist. Skipping seed.');
      return;
    }

    await Hotel.insertMany(naranHotels);
    console.log('Naran hotels seeded successfully');
  } catch (error) {
    console.error('Error seeding Naran hotels:', error);
  }
};

module.exports = seedNaranHotels;
