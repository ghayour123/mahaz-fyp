const Package = require('../models/Package');

const seedPackages = async () => {
  try {
    const existingPackages = await Package.find();
    if (existingPackages.length > 0) {
      console.log('Packages already exist. Skipping seed.');
      return;
    }

    const packagesData = [
      {
        name: '5-Day Naran Valley Premium Tour',
        destinations: ['Naran', 'Saif-ul-Malook', 'Babusar Top', 'Lalazar', 'Pyala Lake'],
        duration: 5,
        price: 45000,
        images: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200',
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200'
        ],
        description: 'Experience the breathtaking beauty of Naran Valley with our premium 5-day tour. Visit iconic destinations including the mesmerizing Saif-ul-Malook Lake, Babusar Top, and scenic Lalazar.',
        includes: [
          'Premium hotel accommodation (4 nights)',
          'Private 4x4 transport with experienced driver',
          '3 meals daily (breakfast, lunch, dinner)',
          'Professional tour guide',
          'All entry fees and permits',
          'Travel insurance',
          '24/7 support'
        ],
        rating: 4.7,
        totalReviews: 89,
        available: true,
      },
      {
        name: '7-Day Hunza Valley Luxury Experience',
        destinations: ['Hunza', 'Karimabad', 'Altit Fort', 'Baltit Fort', 'Attabad Lake', 'Passu Cones', 'Khunjerab Pass'],
        duration: 7,
        price: 65000,
        images: [
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200',
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200'
        ],
        description: 'Luxury 7-day journey through the majestic Hunza Valley. Explore ancient forts, crystal-clear lakes, and experience the rich culture of the region with premium accommodations and services.',
        includes: [
          'Luxury hotel accommodation (6 nights)',
          'Premium 4x4 SUV transport',
          'All meals (breakfast, lunch, dinner)',
          'Expert local guide',
          'Cultural experiences and activities',
          'All entry fees and permits',
          'Travel insurance',
          'Airport transfers',
          '24/7 concierge support'
        ],
        rating: 4.9,
        totalReviews: 156,
        available: true,
      },
      {
        name: '6-Day Skardu Adventure Expedition',
        destinations: ['Skardu', 'Shigar', 'Deosai Plains', 'Sheosar Lake', 'Shangrila Resort', 'K2 Base Camp Viewpoint'],
        duration: 6,
        price: 55000,
        images: [
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200'
        ],
        description: 'Adventure-packed 6-day expedition to Skardu, the gateway to K2. Experience the raw beauty of Deosai Plains, pristine lakes, and witness the world\'s second-highest peak.',
        includes: [
          'Hotel & camping accommodation (5 nights)',
          '4x4 transport with expert driver',
          'All meals (breakfast, lunch, dinner)',
          'Professional trek guide',
          'Camping equipment',
          'All permits and entry fees',
          'Travel insurance',
          'Emergency support'
        ],
        rating: 4.8,
        totalReviews: 123,
        available: true,
      },
      {
        name: '3-Day Naran Quick Escape',
        destinations: ['Naran', 'Saif-ul-Malook', 'Lalazar'],
        duration: 3,
        price: 28000,
        images: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200',
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200',
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200'
        ],
        description: 'Perfect weekend getaway to Naran Valley. Visit the famous Saif-ul-Malook Lake and enjoy the scenic beauty of Lalazar in this compact 3-day tour.',
        includes: [
          'Hotel accommodation (2 nights)',
          'Transport with driver',
          'Breakfast and dinner',
          'Tour guide',
          'Entry fees'
        ],
        rating: 4.5,
        totalReviews: 67,
        available: true,
      },
      {
        name: '10-Day Complete Northern Pakistan Tour',
        destinations: ['Naran', 'Hunza', 'Skardu', 'Fairy Meadows', 'Deosai', 'Attabad Lake'],
        duration: 10,
        price: 95000,
        images: [
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200',
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200'
        ],
        description: 'Ultimate 10-day comprehensive tour covering all major destinations in Northern Pakistan. Experience the best of Naran, Hunza, and Skardu in one unforgettable journey.',
        includes: [
          'Premium hotels & camping (9 nights)',
          'Luxury 4x4 transport',
          'All meals included',
          'Expert guides for each region',
          'All activities and experiences',
          'Entry fees and permits',
          'Travel insurance',
          'Airport transfers',
          '24/7 support'
        ],
        rating: 4.9,
        totalReviews: 94,
        available: true,
      },
    ];

    await Package.insertMany(packagesData);
    console.log('Tour packages seeded successfully');
  } catch (error) {
    console.error('Error seeding packages:', error);
  }
};

module.exports = seedPackages;
