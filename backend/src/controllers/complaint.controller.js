const Complaint = require('../models/Complaint');
const asyncHandler = require('../utils/asyncHandler');
const { uploadToCloudinary } = require('../config/cloudinary');

const createComplaint = asyncHandler(async (req, res) => {
  const { category, title, description, location, guestInfo } = req.body;

  let photoUrl = null;
  if (req.file) {
    photoUrl = await uploadToCloudinary(req.file);
  }

  let parsedGuestInfo = null;
  if (guestInfo) {
    try {
      parsedGuestInfo = typeof guestInfo === 'string' ? JSON.parse(guestInfo) : guestInfo;
    } catch (e) {
      parsedGuestInfo = null;
    }
  }

  const complaint = await Complaint.create({
    userId: req.user ? req.user._id : null,
    guestInfo: parsedGuestInfo,
    category,
    title,
    description,
    location: {
      lat: parseFloat(location.lat),
      lng: parseFloat(location.lng),
    },
    photoUrl,
    status: 'pending',
  });

  res.status(201).json({
    success: true,
    complaint,
  });
});

const getComplaints = asyncHandler(async (req, res) => {
  const query = {};

  if (req.user && req.user.role !== 'admin') {
    query.userId = req.user._id;
  }

  const complaints = await Complaint.find(query)
    .populate('userId', 'name email phone')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    complaints,
  });
});

const getComplaintById = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id)
    .populate('userId', 'name email phone');

  if (!complaint) {
    return res.status(404).json({
      success: false,
      message: 'Complaint not found',
    });
  }

  res.json({
    success: true,
    complaint,
  });
});

const updateComplaintStatus = asyncHandler(async (req, res) => {
  const { status, adminResponse, forwardedTo } = req.body;
  const complaint = await Complaint.findById(req.params.id);

  if (!complaint) {
    return res.status(404).json({
      success: false,
      message: 'Complaint not found',
    });
  }

  complaint.status = status || complaint.status;
  if (adminResponse) complaint.adminResponse = adminResponse;
  if (forwardedTo) complaint.forwardedTo = forwardedTo;

  await complaint.save();

  res.json({
    success: true,
    complaint,
  });
});

module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
};
