const Package = require('../models/Package');
const asyncHandler = require('../utils/asyncHandler');

const createPackage = asyncHandler(async (req, res) => {
  const package = await Package.create(req.body);

  res.status(201).json({
    success: true,
    package,
  });
});

const getPackages = asyncHandler(async (req, res) => {
  const { destination, minPrice, maxPrice, minRating, duration } = req.query;
  const query = { available: true };

  if (destination) {
    query.destinations = { $in: [new RegExp(destination, 'i')] };
  }
  if (minPrice || maxPrice) {
    query.price = {};
    if (minPrice) query.price.$gte = parseFloat(minPrice);
    if (maxPrice) query.price.$lte = parseFloat(maxPrice);
  }
  if (minRating) {
    query.rating = { $gte: parseFloat(minRating) };
  }
  if (duration) {
    query.duration = parseInt(duration);
  }

  const packages = await Package.find(query)
    .sort({ rating: -1, price: 1 });

  res.json({
    success: true,
    packages,
  });
});

const getPackageById = asyncHandler(async (req, res) => {
  const package = await Package.findById(req.params.id);

  if (!package) {
    return res.status(404).json({
      success: false,
      message: 'Package not found',
    });
  }

  res.json({
    success: true,
    package,
  });
});

const updatePackage = asyncHandler(async (req, res) => {
  const package = await Package.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  if (!package) {
    return res.status(404).json({
      success: false,
      message: 'Package not found',
    });
  }

  res.json({
    success: true,
    package,
  });
});

const deletePackage = asyncHandler(async (req, res) => {
  const package = await Package.findByIdAndDelete(req.params.id);

  if (!package) {
    return res.status(404).json({
      success: false,
      message: 'Package not found',
    });
  }

  res.json({
    success: true,
    message: 'Package deleted successfully',
  });
});

module.exports = {
  createPackage,
  getPackages,
  getPackageById,
  updatePackage,
  deletePackage,
};
