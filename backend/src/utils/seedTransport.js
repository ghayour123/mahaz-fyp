const Transport = require('../models/Transport');
const User = require('../models/User');

const seedTransport = async () => {
  try {
    const existingTransport = await Transport.find();
    if (existingTransport.length > 0) {
      console.log('Transport data already exists. Skipping seed.');
      return;
    }

    let transportPartner = await User.findOne({ role: 'transport_partner', approved: true });
    
    if (!transportPartner) {
      transportPartner = await User.create({
        name: 'Northern Transport Services',
        email: 'transport@northernpakistan.com',
        password: 'Transport123!',
        role: 'transport_partner',
        approved: true,
        emailVerified: true,
      });
    }

    const transportData = [
      {
        partnerId: transportPartner._id,
        vehicles: [
          {
            name: 'Toyota Land Cruiser Prado',
            type: 'suv',
            price: 15000,
            capacity: 7,
            available: true,
            features: ['4WD', 'AC', 'Music System', 'Comfortable Seats', 'GPS Navigation'],
            images: [
              'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800',
              'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=800'
            ],
            description: 'Premium SUV for comfortable long-distance travel',
          },
          {
            name: 'Jeep Wrangler 4x4',
            type: '4x4',
            price: 12000,
            capacity: 5,
            available: true,
            features: ['4WD', 'Off-road Capable', 'AC', 'Music System'],
            images: [
              'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=800',
              'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800'
            ],
            description: 'Rugged 4x4 for mountain terrain and off-road adventures',
          },
          {
            name: 'Toyota Hiace Van',
            type: 'van',
            price: 10000,
            capacity: 12,
            available: true,
            features: ['Spacious', 'AC', 'Comfortable Seating', 'Luggage Space'],
            images: [
              'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=800',
              'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800'
            ],
            description: 'Comfortable van for group travel',
          },
          {
            name: 'Local 4x4 Jeep',
            type: '4x4',
            price: 8000,
            capacity: 6,
            available: true,
            features: ['4WD', 'Local Driver', 'Mountain Expert'],
            images: [
              'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=800',
              'https://images.unsplash.com/photo-1606664515524-ed2f786a0ad6?w=800'
            ],
            description: 'Local jeep with experienced driver for mountain routes',
          },
        ],
        rating: 4.6,
        totalReviews: 78,
      },
    ];

    await Transport.insertMany(transportData);
    console.log('Transport data seeded successfully');
  } catch (error) {
    console.error('Error seeding transport data:', error);
  }
};

module.exports = seedTransport;
