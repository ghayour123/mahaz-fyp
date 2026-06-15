const Location = require('../models/Location');
const Hotel = require('../models/Hotel');
const asyncHandler = require('../utils/asyncHandler');

const createLocation = asyncHandler(async (req, res) => {
  const location = await Location.create(req.body);

  res.status(201).json({
    success: true,
    location,
  });
});

const getLocations = asyncHandler(async (req, res) => {
  const locations = await Location.find()
    .populate('nearbyHotels', 'name pricePerNight images rating')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    locations,
  });
});

const getLocationById = asyncHandler(async (req, res) => {
  const location = await Location.findById(req.params.id)
    .populate('nearbyHotels', 'name pricePerNight images rating address coordinates');

  if (!location) {
    return res.status(404).json({
      success: false,
      message: 'Location not found',
    });
  }

  res.json({
    success: true,
    location,
  });
});

const updateLocation = asyncHandler(async (req, res) => {
  const location = await Location.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!location) {
    return res.status(404).json({
      success: false,
      message: 'Location not found',
    });
  }

  res.json({
    success: true,
    location,
  });
});

const deleteLocation = asyncHandler(async (req, res) => {
  const location = await Location.findByIdAndDelete(req.params.id);

  if (!location) {
    return res.status(404).json({
      success: false,
      message: 'Location not found',
    });
  }

  res.json({
    success: true,
    message: 'Location deleted successfully',
  });
});

module.exports = {
  createLocation,
  getLocations,
  getLocationById,
  updateLocation,
  deleteLocation,
};
