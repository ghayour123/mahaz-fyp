const crypto = require('crypto');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendEmailVerificationEmail,
} = require('../services/email.service');
const generateToken = require('../utils/generateToken');

const signup = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const normalizedEmail = email.toLowerCase().trim();
  
  const userExists = await User.findOne({ email: normalizedEmail });
  if (userExists) {
    return res.status(400).json({
      success: false,
      message: 'User already exists with this email',
    });
  }

  const emailVerificationToken = crypto.randomBytes(32).toString('hex');
  
  const user = await User.create({
    name,
    email: normalizedEmail,
    password,
    role,
    emailVerificationToken,
    approved: role === 'traveler',
  });

  try {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email?token=${emailVerificationToken}`;
    await sendEmailVerificationEmail(normalizedEmail, verificationUrl);
  } catch (emailError) {
    console.error('Email verification send failed:', emailError.message);
  }
  
  if (user.approved) {
    try {
      await sendWelcomeEmail(normalizedEmail, name, role);
    } catch (emailError) {
      console.error('Welcome email send failed:', emailError.message);
    }
  }

  res.status(201).json({
    success: true,
    message: 'Account created successfully. Please login to continue.',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      approved: user.approved,
    },
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required',
    });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail }).select('+password');
  
  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials',
    });
  }

  if (!user.password) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials',
    });
  }

  const isPasswordMatch = await user.matchPassword(password);
  
  if (!isPasswordMatch) {
    return res.status(401).json({
      success: false,
      message: 'Invalid credentials',
    });
  }

  if (user.role !== 'traveler' && !user.approved) {
    return res.status(403).json({
      success: false,
      message: 'Your account is pending approval',
    });
  }

  const token = generateToken(user._id);

  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      approved: user.approved,
    },
    token,
  });
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const normalizedEmail = email.toLowerCase().trim();
  const user = await User.findOne({ email: normalizedEmail });
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
    });
  }

  const resetToken = crypto.randomBytes(32).toString('hex');
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpires = Date.now() + 60 * 60 * 1000;
  await user.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
  await sendPasswordResetEmail(normalizedEmail, resetUrl);

  res.json({
    success: true,
    message: 'Reset email sent',
  });
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpires: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: 'Invalid or expired token',
    });
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpires = undefined;
  await user.save();

  const jwtToken = generateToken(user._id);

  res.json({
    success: true,
    message: 'Password reset successful',
    token: jwtToken,
  });
});

const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.body;

  const user = await User.findOne({ emailVerificationToken: token });

  if (!user) {
    return res.status(400).json({
      success: false,
      message: 'Invalid verification token',
    });
  }

  user.emailVerified = true;
  user.emailVerificationToken = undefined;
  await user.save();

  res.json({
    success: true,
    message: 'Email verified successfully',
  });
});

module.exports = {
  signup,
  login,
  forgotPassword,
  resetPassword,
  verifyEmail,
};
