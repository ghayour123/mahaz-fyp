const JeepRequest = require('../models/JeepRequest');
const JeepDriver = require('../models/JeepDriver');
const asyncHandler = require('../utils/asyncHandler');

const calculateFare = (destination, persons, vehicleType) => {
  const baseFares = {
    saif_ul_malook: { prado: 8000, jeep: 5000, local_4x4: 3000 },
    lalazar: { prado: 10000, jeep: 6000, local_4x4: 4000 },
    pyala_lake: { prado: 12000, jeep: 7000, local_4x4: 5000 },
    babusar_top: { prado: 15000, jeep: 9000, local_4x4: 6000 },
  };

  const baseFare = baseFares[destination]?.[vehicleType] || 5000;
  const personMultiplier = persons > 4 ? 1.2 : 1;
  return Math.round(baseFare * personMultiplier);
};

const calculateTime = (destination) => {
  const times = {
    saif_ul_malook: 45,
    lalazar: 60,
    pyala_lake: 90,
    babusar_top: 120,
  };
  return times[destination] || 60;
};

const createJeepRequest = asyncHandler(async (req, res) => {
  const { pickupLocation, destination, persons, guestInfo } = req.body;

  const vehicleType = persons <= 4 ? 'jeep' : persons <= 6 ? 'prado' : 'local_4x4';
  const estimatedFare = calculateFare(destination, persons, vehicleType);
  const estimatedTime = calculateTime(destination);

  const request = await JeepRequest.create({
    userId: req.user ? req.user._id : null,
    guestInfo: guestInfo || null,
    pickupLocation,
    destination,
    persons,
    estimatedFare,
    estimatedTime,
    vehicleType,
    status: 'pending',
  });

  const availableDrivers = await JeepDriver.find({
    available: true,
    vehicleType: vehicleType,
  }).limit(5);

  res.status(201).json({
    success: true,
    request,
    availableDrivers: availableDrivers.length,
  });
});

const getJeepRequests = asyncHandler(async (req, res) => {
  const query = {};

  if (req.user && req.user.role !== 'admin') {
    if (req.user.role === 'transport_partner') {
      const driver = await JeepDriver.findOne({ userId: req.user._id });
      if (driver) {
        query.driverId = driver._id;
      } else {
        query.userId = req.user._id;
      }
    } else {
      query.userId = req.user._id;
    }
  }

  const requests = await JeepRequest.find(query)
    .populate('userId', 'name email phone')
    .populate('driverId')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    requests,
  });
});

const getJeepRequestById = asyncHandler(async (req, res) => {
  const request = await JeepRequest.findById(req.params.id)
    .populate('userId', 'name email phone')
    .populate('driverId');

  if (!request) {
    return res.status(404).json({
      success: false,
      message: 'Request not found',
    });
  }

  res.json({
    success: true,
    request,
  });
});

const acceptJeepRequest = asyncHandler(async (req, res) => {
  const request = await JeepRequest.findById(req.params.id);

  if (!request) {
    return res.status(404).json({
      success: false,
      message: 'Request not found',
    });
  }

  if (request.status !== 'pending') {
    return res.status(400).json({
      success: false,
      message: 'Request already processed',
    });
  }

  const driver = await JeepDriver.findOne({ userId: req.user._id });

  if (!driver) {
    return res.status(404).json({
      success: false,
      message: 'Driver profile not found',
    });
  }

  if (!driver.available) {
    return res.status(400).json({
      success: false,
      message: 'Driver is not available',
    });
  }

  request.status = 'accepted';
  request.driverId = driver._id;
  request.driverInfo = {
    name: driver.name,
    phone: driver.phone,
    vehicleNumber: driver.vehicleNumber,
    vehicleType: driver.vehicleType,
  };

  driver.available = false;
  await driver.save();
  await request.save();

  res.json({
    success: true,
    request,
  });
});

const completeJeepRequest = asyncHandler(async (req, res) => {
  const { rating, feedback } = req.body;
  const request = await JeepRequest.findById(req.params.id);

  if (!request) {
    return res.status(404).json({
      success: false,
      message: 'Request not found',
    });
  }

  request.status = 'completed';
  if (rating) request.rating = rating;
  if (feedback) request.feedback = feedback;

  await request.save();

  if (request.driverId) {
    const driver = await JeepDriver.findById(request.driverId);
    if (driver && rating) {
      const totalRides = driver.totalRides + 1;
      const newRating = ((driver.rating * driver.totalRides) + rating) / totalRides;
      driver.rating = newRating;
      driver.totalRides = totalRides;
      driver.available = true;
      await driver.save();
    }
  }

  res.json({
    success: true,
    request,
  });
});

const getAvailableDrivers = asyncHandler(async (req, res) => {
  const { destination, persons } = req.query;
  const vehicleType = persons <= 4 ? 'jeep' : persons <= 6 ? 'prado' : 'local_4x4';

  const drivers = await JeepDriver.find({
    available: true,
    vehicleType: vehicleType,
  }).select('name phone vehicleType vehicleNumber rating totalRides');

  res.json({
    success: true,
    drivers,
  });
});

module.exports = {
  createJeepRequest,
  getJeepRequests,
  getJeepRequestById,
  acceptJeepRequest,
  completeJeepRequest,
  getAvailableDrivers,
};
