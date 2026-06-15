const express = require('express');
const router = express.Router();
const { sendMessage, getChatHistory, getChatLogs } = require('../controllers/chatbot.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

router.post('/message', sendMessage);
router.get('/history', protect, getChatHistory);
router.get('/logs', protect, authorize('admin'), getChatLogs);

module.exports = router;
