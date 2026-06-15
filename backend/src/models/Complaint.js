const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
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
    category: {
      type: String,
      enum: ['tourism_police', 'traffic_police', 'general_police', 'other'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      minlength: 5,
    },
    description: {
      type: String,
      required: true,
      minlength: 20,
    },
    location: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    photoUrl: String,
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'resolved', 'forwarded'],
      default: 'pending',
    },
    adminResponse: String,
    forwardedTo: [String],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Complaint', complaintSchema);
