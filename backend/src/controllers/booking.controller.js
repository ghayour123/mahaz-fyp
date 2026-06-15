const Booking = require('../models/Booking');
const Hotel = require('../models/Hotel');
const asyncHandler = require('../utils/asyncHandler');

const createBooking = asyncHandler(async (req, res) => {
  const { type, hotelId, itemId, checkIn, checkOut, rooms, guests, guestInfo } = req.body;

  let amount = 0;
  let itemName = '';

  if (type === 'hotel' && hotelId) {
    const hotel = await Hotel.findById(hotelId);
    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found',
      });
    }

    if (hotel.availableRooms < (rooms || 1)) {
      return res.status(400).json({
        success: false,
        message: 'Not enough rooms available',
      });
    }

    const nights = Math.ceil((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    amount = hotel.pricePerNight * (rooms || 1) * nights;
    itemName = hotel.name;
  }

  const booking = await Booking.create({
    userId: req.user ? req.user._id : null,
    guestInfo: guestInfo || null,
    type,
    hotelId: type === 'hotel' ? hotelId : null,
    itemId,
    itemName,
    checkIn: type === 'hotel' ? checkIn : null,
    checkOut: type === 'hotel' ? checkOut : null,
    rooms: rooms || 1,
    guests,
    amount,
    status: 'pending',
  });

  if (type === 'hotel' && hotelId) {
    await Hotel.findByIdAndUpdate(hotelId, {
      $inc: {
        availableRooms: -(rooms || 1),
        bookedRooms: rooms || 1,
      },
    });
  }

  res.status(201).json({
    success: true,
    booking,
  });
});

const getBookings = asyncHandler(async (req, res) => {
  const query = {};
  
  if (req.user) {
    query.userId = req.user._id;
  }

  const bookings = await Booking.find(query)
    .populate('hotelId', 'name destination images')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    bookings,
  });
});

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('hotelId', 'name destination images address')
    .populate('userId', 'name email phone');

  if (!booking) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found',
    });
  }

  res.json({
    success: true,
    booking,
  });
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const booking = await Booking.findById(req.params.id);

  if (!booking) {
    return res.status(404).json({
      success: false,
      message: 'Booking not found',
    });
  }

  booking.status = status;
  await booking.save();

  if (status === 'rejected' || status === 'cancelled') {
    if (booking.type === 'hotel' && booking.hotelId) {
      await Hotel.findByIdAndUpdate(booking.hotelId, {
        $inc: {
          availableRooms: booking.rooms,
          bookedRooms: -booking.rooms,
        },
      });
    }
  }

  res.json({
    success: true,
    booking,
  });
});

module.exports = {
  createBooking,
  getBookings,
  getBookingById,
  updateBookingStatus,
};
