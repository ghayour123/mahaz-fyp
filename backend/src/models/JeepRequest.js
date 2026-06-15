const mongoose = require('mongoose');

const jeepRequestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
    guestInfo: {
      name: String,
      phone: String,
      email: String,
    },
    pickupLocation: {
      name: String,
      lat: Number,
      lng: Number,
    },
    destination: {
      type: String,
      enum: ['saif_ul_malook', 'lalazar', 'pyala_lake', 'babusar_top'],
      required: true,
    },
    persons: {
      type: Number,
      required: true,
      min: 1,
    },
    estimatedFare: {
      type: Number,
      required: true,
    },
    estimatedTime: {
      type: Number,
      required: true,
    },
    vehicleType: {
      type: String,
      enum: ['prado', 'jeep', 'local_4x4'],
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'completed', 'cancelled'],
      default: 'pending',
    },
    driverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'JeepDriver',
    },
    driverInfo: {
      name: String,
      phone: String,
      vehicleNumber: String,
      vehicleType: String,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    feedback: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('JeepRequest', jeepRequestSchema);
