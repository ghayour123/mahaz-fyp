const express = require('express');
const router = express.Router();
const {
  createJeepRequest,
  getJeepRequests,
  getJeepRequestById,
  acceptJeepRequest,
  completeJeepRequest,
  getAvailableDrivers,
} = require('../controllers/jeep.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/request', createJeepRequest);
router.get('/request', protect, getJeepRequests);
router.get('/request/:id', protect, getJeepRequestById);
router.post('/request/:id/accept', protect, authorize('transport_partner'), acceptJeepRequest);
router.post('/request/:id/complete', protect, completeJeepRequest);
router.get('/drivers', getAvailableDrivers);

module.exports = router;
