const Hotel = require('../models/Hotel');
const Transport = require('../models/Transport');
const Package = require('../models/Package');
const asyncHandler = require('../utils/asyncHandler');

const search = asyncHandler(async (req, res) => {
  const {
    destination,
    type = 'all',
    minPrice,
    maxPrice,
    minRating,
    checkIn,
    checkOut,
  } = req.query;

  const results = {
    hotels: [],
    transport: [],
    packages: [],
  };

  if (type === 'all' || type === 'hotel') {
    let hotelQuery = {};

    if (destination) {
      hotelQuery.destination = destination.toLowerCase();
    }

    if (minRating) {
      hotelQuery.rating = { $gte: parseFloat(minRating) };
    }

    let hotels = await Hotel.find(hotelQuery).populate('partnerId', 'name email');

    if (minPrice || maxPrice) {
      hotels = hotels.filter((hotel) => {
        const price = hotel.pricePerNight || (hotel.rooms?.[0]?.price || 0);
        if (minPrice && price < parseFloat(minPrice)) return false;
        if (maxPrice && price > parseFloat(maxPrice)) return false;
        return true;
      });
    }

    results.hotels = hotels;
  }

  if (type === 'all' || type === 'transport') {
    let transportQuery = {};

    if (minRating) {
      transportQuery.rating = { $gte: parseFloat(minRating) };
    }

    let transports = await Transport.find(transportQuery).populate('partnerId', 'name email');

    if (minPrice || maxPrice) {
      transports = transports.map((transport) => {
        const filteredVehicles = transport.vehicles.filter((vehicle) => {
          if (minPrice && vehicle.price < parseFloat(minPrice)) return false;
          if (maxPrice && vehicle.price > parseFloat(maxPrice)) return false;
          return true;
        });
        return { ...transport.toObject(), vehicles: filteredVehicles };
      }).filter((transport) => transport.vehicles.length > 0);
    }

    results.transport = transports;
  }

  if (type === 'all' || type === 'package') {
    let packageQuery = { available: true };

    if (destination) {
      packageQuery.destinations = { $in: [new RegExp(destination, 'i')] };
    }

    if (minRating) {
      packageQuery.rating = { $gte: parseFloat(minRating) };
    }

    let packages = await Package.find(packageQuery);

    if (minPrice || maxPrice) {
      packages = packages.filter((pkg) => {
        if (minPrice && pkg.price < parseFloat(minPrice)) return false;
        if (maxPrice && pkg.price > parseFloat(maxPrice)) return false;
        return true;
      });
    }

    results.packages = packages;
  }

  const total = results.hotels.length + results.transport.length + results.packages.length;

  res.json({
    success: true,
    results,
    total,
  });
});

module.exports = { search };
