const Destination = require('../models/Destination');
const { getWeather } = require('../services/weather.service');
const asyncHandler = require('../utils/asyncHandler');

const getDestinations = asyncHandler(async (req, res) => {
  const destinations = await Destination.find().sort({ name: 1 });

  res.json({
    success: true,
    destinations,
  });
});

const getDestinationBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const destination = await Destination.findOne({ slug });

  if (!destination) {
    return res.status(404).json({
      success: false,
      message: 'Destination not found',
    });
  }

  res.json({
    success: true,
    destination,
  });
});

const getDestinationWeather = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const destination = await Destination.findOne({ slug });

  if (!destination) {
    return res.status(404).json({
      success: false,
      message: 'Destination not found',
    });
  }

  const weather = await getWeather(destination.latitude, destination.longitude);

  res.json({
    success: true,
    weather,
  });
});

module.exports = {
  getDestinations,
  getDestinationBySlug,
  getDestinationWeather,
};
