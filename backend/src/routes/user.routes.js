const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, uploadDocument } = require('../controllers/user.controller');
const { protect } = require('../middleware/auth.middleware');
const { upload } = require('../middleware/upload.middleware');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.post('/upload-document', protect, upload.single('file'), uploadDocument);

module.exports = router;
