const Hotel = require('../models/Hotel');
const asyncHandler = require('../utils/asyncHandler');

const createHotel = asyncHandler(async (req, res) => {
  const hotel = await Hotel.create(req.body);

  res.status(201).json({
    success: true,
    hotel,
  });
});

const getHotels = asyncHandler(async (req, res) => {
  const { destination, minPrice, maxPrice, minRating, availableRooms } = req.query;
  const query = {};

  if (destination) {
    query.destination = destination;
  }
  if (minPrice || maxPrice) {
    query.pricePerNight = {};
    if (minPrice) query.pricePerNight.$gte = parseFloat(minPrice);
    if (maxPrice) query.pricePerNight.$lte = parseFloat(maxPrice);
  }
  if (minRating) {
    query.rating = { $gte: parseFloat(minRating) };
  }
  if (availableRooms) {
    query.availableRooms = { $gte: parseInt(availableRooms) };
  }

  const hotels = await Hotel.find(query)
    .sort({ rating: -1, pricePerNight: 1 });

  res.json({
    success: true,
    hotels,
  });
});

const getHotelById = asyncHandler(async (req, res) => {
  const hotel = await Hotel.findById(req.params.id)
    .populate('partnerId', 'name email phone');

  if (!hotel) {
    return res.status(404).json({
      success: false,
      message: 'Hotel not found',
    });
  }

  res.json({
    success: true,
    hotel,
  });
});

const updateHotel = asyncHandler(async (req, res) => {
  const hotel = await Hotel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!hotel) {
    return res.status(404).json({
      success: false,
      message: 'Hotel not found',
    });
  }

  res.json({
    success: true,
    hotel,
  });
});

const deleteHotel = asyncHandler(async (req, res) => {
  const hotel = await Hotel.findByIdAndDelete(req.params.id);

  if (!hotel) {
    return res.status(404).json({
      success: false,
      message: 'Hotel not found',
    });
  }

  res.json({
    success: true,
    message: 'Hotel deleted successfully',
  });
});

module.exports = {
  createHotel,
  getHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
};
