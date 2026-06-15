const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    nameUr: String,
    description: {
      type: String,
      required: true,
    },
    descriptionUr: String,
    images: [String],
    coordinates: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    nearbyHotels: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hotel',
    }],
    category: {
      type: String,
      enum: ['lake', 'mountain', 'valley', 'fort', 'park', 'other'],
      default: 'other',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Location', locationSchema);
