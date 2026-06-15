const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    nameUr: {
      type: String,
      required: [true, 'Urdu name is required'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
    },
    descriptionUr: {
      type: String,
      required: [true, 'Urdu description is required'],
    },
    image: String,
    bestTime: String,
    bestTimeUr: String,
    latitude: {
      type: Number,
      required: [true, 'Latitude is required'],
    },
    longitude: {
      type: Number,
      required: [true, 'Longitude is required'],
    },
    culture: [String],
    cultureUr: [String],
    safety: [String],
    safetyUr: [String],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Destination', destinationSchema);
