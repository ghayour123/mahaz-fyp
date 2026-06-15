const JeepDriver = require('../models/JeepDriver');
const User = require('../models/User');

const seedJeepDrivers = async () => {
  try {
    const existingDrivers = await JeepDriver.find();
    if (existingDrivers.length > 0) {
      console.log('Jeep drivers already exist. Skipping seed.');
      return;
    }

    const driversData = [
      {
        name: 'Ahmed Khan',
        phone: '+92-300-1234567',
        vehicleType: 'prado',
        vehicleNumber: 'KPK-1234',
        available: true,
        currentLocation: { lat: 34.9036, lng: 73.6553 },
        rating: 4.8,
        totalRides: 156,
      },
      {
        name: 'Hassan Ali',
        phone: '+92-300-2345678',
        vehicleType: 'jeep',
        vehicleNumber: 'KPK-2345',
        available: true,
        currentLocation: { lat: 34.9050, lng: 73.6580 },
        rating: 4.6,
        totalRides: 128,
      },
      {
        name: 'Bilal Shah',
        phone: '+92-300-3456789',
        vehicleType: 'local_4x4',
        vehicleNumber: 'KPK-3456',
        available: true,
        currentLocation: { lat: 34.9070, lng: 73.6560 },
        rating: 4.7,
        totalRides: 142,
      },
      {
        name: 'Zain Malik',
        phone: '+92-300-4567890',
        vehicleType: 'prado',
        vehicleNumber: 'KPK-4567',
        available: true,
        currentLocation: { lat: 34.9100, lng: 73.6600 },
        rating: 4.9,
        totalRides: 189,
      },
      {
        name: 'Usman Khan',
        phone: '+92-300-5678901',
        vehicleType: 'jeep',
        vehicleNumber: 'KPK-5678',
        available: true,
        currentLocation: { lat: 34.9020, lng: 73.6530 },
        rating: 4.5,
        totalRides: 98,
      },
      {
        name: 'Faisal Ahmed',
        phone: '+92-300-6789012',
        vehicleType: 'local_4x4',
        vehicleNumber: 'KPK-6789',
        available: true,
        currentLocation: { lat: 34.9080, lng: 73.6520 },
        rating: 4.4,
        totalRides: 112,
      },
    ];

    for (const driverData of driversData) {
      let driverUser = await User.findOne({ email: `${driverData.name.toLowerCase().replace(' ', '')}@driver.com` });
      
      if (!driverUser) {
        driverUser = await User.create({
          name: driverData.name,
          email: `${driverData.name.toLowerCase().replace(' ', '')}@driver.com`,
          password: 'Driver123!',
          role: 'transport_partner',
          approved: true,
          emailVerified: true,
        });
      }

      await JeepDriver.create({
        ...driverData,
        userId: driverUser._id,
      });
    }

    console.log('Jeep drivers seeded successfully');
  } catch (error) {
    console.error('Error seeding jeep drivers:', error);
  }
};

module.exports = seedJeepDrivers;
