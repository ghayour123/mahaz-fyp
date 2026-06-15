const mongoose = require('mongoose');
require('dotenv').config();
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Transport = require('../models/Transport');
const bcrypt = require('bcrypt');

const seedDummyData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Password123!', salt);

    let hotelPartner = await User.findOne({ email: 'hotelpartner@test.com' });
    if (!hotelPartner) {
      hotelPartner = await User.create({
        name: 'Mountain View Hotels',
        email: 'hotelpartner@test.com',
        password: hashedPassword,
        role: 'hotel_partner',
        approved: true,
        emailVerified: true,
      });
      console.log('Created hotel partner');
    }

    let transportPartner = await User.findOne({ email: 'transportpartner@test.com' });
    if (!transportPartner) {
      transportPartner = await User.create({
        name: 'Northern Transport Services',
        email: 'transportpartner@test.com',
        password: hashedPassword,
        role: 'transport_partner',
        approved: true,
        emailVerified: true,
      });
      console.log('Created transport partner');
    }

    let existingHotel = await Hotel.findOne({ partnerId: hotelPartner._id });
    if (!existingHotel) {
      const hotel = await Hotel.create({
        partnerId: hotelPartner._id,
        name: 'Mountain View Hotel Naran',
        destination: 'naran',
        address: 'Main Road, Naran Valley',
        coordinates: { lat: 34.9036, lng: 73.6553 },
        rooms: [
          {
            name: 'Deluxe Double Room',
            type: 'double',
            price: 8500,
            capacity: 2,
            available: true,
            facilities: ['Free WiFi', 'Breakfast', 'Mountain View', 'Parking', 'Heating'],
            images: ['https://images.unsplash.com/photo-1629996628328-a35ab39c5e14'],
            description: 'Comfortable double room with mountain view'
          },
          {
            name: 'Family Suite',
            type: 'family',
            price: 12000,
            capacity: 4,
            available: true,
            facilities: ['Free WiFi', 'Breakfast', 'Mountain View', 'Parking', 'Room Service'],
            images: ['https://images.unsplash.com/photo-1629996628328-a35ab39c5e14'],
            description: 'Spacious family suite perfect for groups'
          },
          {
            name: 'Standard Single',
            type: 'single',
            price: 5500,
            capacity: 1,
            available: true,
            facilities: ['Free WiFi', 'Breakfast', 'Parking'],
            images: ['https://images.unsplash.com/photo-1629996628328-a35ab39c5e14'],
            description: 'Cozy single room for solo travelers'
          }
        ],
        rating: 4.5,
        totalReviews: 128
      });
      console.log('Created hotel: Mountain View Hotel Naran');
    }

    existingHotel = await Hotel.findOne({ partnerId: hotelPartner._id, destination: 'hunza' });
    if (!existingHotel) {
      const hotel2 = await Hotel.create({
        partnerId: hotelPartner._id,
        name: 'Hunza Serena Inn',
        destination: 'hunza',
        address: 'Karimabad, Hunza Valley',
        coordinates: { lat: 36.3167, lng: 74.6500 },
        rooms: [
          {
            name: 'Valley View Suite',
            type: 'suite',
            price: 15000,
            capacity: 3,
            available: true,
            facilities: ['Free WiFi', 'Breakfast', 'Valley View', 'Parking', 'Spa Access'],
            images: ['https://images.unsplash.com/photo-1715338385730-2329158cf659'],
            description: 'Luxurious suite with stunning valley views'
          },
          {
            name: 'Deluxe Double',
            type: 'double',
            price: 10000,
            capacity: 2,
            available: true,
            facilities: ['Free WiFi', 'Breakfast', 'Valley View', 'Parking'],
            images: ['https://images.unsplash.com/photo-1715338385730-2329158cf659'],
            description: 'Comfortable double room overlooking the valley'
          }
        ],
        rating: 4.7,
        totalReviews: 210
      });
      console.log('Created hotel: Hunza Serena Inn');
    }

    let existingTransport = await Transport.findOne({ partnerId: transportPartner._id });
    if (!existingTransport) {
      const transport = await Transport.create({
        partnerId: transportPartner._id,
        vehicles: [
          {
            name: 'Toyota Land Cruiser - Experienced Driver',
            type: '4x4',
            price: 15000,
            capacity: 6,
            available: true,
            features: ['Off-road capable', 'Seats 6', 'Licensed driver', 'Fuel included', 'AC'],
            images: ['https://images.unsplash.com/photo-1633991333091-0a171af02285'],
            description: 'Reliable 4x4 vehicle perfect for mountain roads'
          },
          {
            name: 'Jeep Wrangler - Mountain Expert',
            type: 'suv',
            price: 12000,
            capacity: 5,
            available: true,
            features: ['Off-road', 'Seats 5', 'Experienced driver', 'Fuel included'],
            images: ['https://images.unsplash.com/photo-1633991333091-0a171af02285'],
            description: 'Compact SUV ideal for smaller groups'
          },
          {
            name: 'Land Cruiser V8 - Luxury',
            type: '4x4',
            price: 20000,
            capacity: 7,
            available: true,
            features: ['Luxury 4x4', 'Seats 7', 'Professional guide', 'Fuel & tolls included', 'AC'],
            images: ['https://images.unsplash.com/photo-1633991333091-0a171af02285'],
            description: 'Premium vehicle with professional guide service'
          },
          {
            name: 'Coaster Bus - Group Tours',
            type: 'bus',
            price: 35000,
            capacity: 25,
            available: true,
            features: ['Seats 25', 'Professional driver', 'AC', 'Comfortable seating', 'Fuel included'],
            images: ['https://images.unsplash.com/photo-1633991333091-0a171af02285'],
            description: 'Perfect for large groups and tour packages'
          }
        ],
        rating: 4.8,
        totalReviews: 95
      });
      console.log('Created transport service with 4 vehicles');
    }

    console.log('Dummy data seeded successfully!');
    console.log('\nTest Credentials:');
    console.log('Hotel Partner: hotelpartner@test.com / Password123!');
    console.log('Transport Partner: transportpartner@test.com / Password123!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding dummy data:', error);
    process.exit(1);
  }
};

seedDummyData();
