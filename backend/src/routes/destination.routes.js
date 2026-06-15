const express = require('express');
const router = express.Router();
const {
  getDestinations,
  getDestinationBySlug,
  getDestinationWeather,
} = require('../controllers/destination.controller');

router.get('/', getDestinations);
router.get('/:slug', getDestinationBySlug);
router.get('/:slug/weather', getDestinationWeather);

module.exports = router;
