const { getLLMResponse } = require('../services/chatbot.service');
const ChatLog = require('../models/ChatLog');
const asyncHandler = require('../utils/asyncHandler');

const sendMessage = asyncHandler(async (req, res) => {
  const { message, language = 'en', sessionId } = req.body;

  if (!message || message.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Message is required',
    });
  }

  if (message.length > 1000) {
    return res.status(400).json({
      success: false,
      message: 'Message too long. Maximum 1000 characters allowed.',
    });
  }

  const newSessionId = sessionId || `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  
  const response = await getLLMResponse(message.trim(), language);
  
  await ChatLog.create({
    userId: req.user ? req.user._id : null,
    sessionId: newSessionId,
    message: message.trim(),
    response: response.text,
    tokensUsed: response.tokensUsed || 0,
  });

  res.json({
    success: true,
    response: response.text,
    language,
    sessionId: newSessionId,
    suggestions: response.suggestions || [],
  });
});

const getChatHistory = asyncHandler(async (req, res) => {
  const { sessionId } = req.query;
  const query = {};

  if (req.user) {
    query.userId = req.user._id;
  }
  if (sessionId) {
    query.sessionId = sessionId;
  }

  const history = await ChatLog.find(query)
    .sort({ createdAt: 1 })
    .limit(50);

  res.json({
    success: true,
    history,
  });
});

const getChatLogs = asyncHandler(async (req, res) => {
  const logs = await ChatLog.find()
    .populate('userId', 'name email')
    .sort({ createdAt: -1 })
    .limit(100);

  res.json({
    success: true,
    logs,
  });
});

module.exports = { sendMessage, getChatHistory, getChatLogs };
