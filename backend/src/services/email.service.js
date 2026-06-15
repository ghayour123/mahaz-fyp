const transporter = require('../config/email');

const sendWelcomeEmail = async (email, name, role) => {
  const subject = 'Welcome to Northern Pakistan Tours';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Welcome ${name}!</h2>
      <p>Thank you for joining Northern Pakistan Tours.</p>
      ${role === 'traveler' 
        ? '<p>Your account has been activated. Start exploring amazing destinations!</p>'
        : '<p>Your partner account is pending approval. We will review your application and notify you soon.</p>'
      }
      <p>Happy travels!</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject,
    html,
  });
};

const sendPasswordResetEmail = async (email, resetUrl) => {
  const subject = 'Reset Your Password';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Password Reset Request</h2>
      <p>You requested a password reset. Click the link below to reset your password:</p>
      <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
      <p>This link expires in 1 hour.</p>
      <p>If you did not request this, please ignore this email.</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject,
    html,
  });
};

const sendEmailVerificationEmail = async (email, verificationUrl) => {
  const subject = 'Verify Your Email';
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Verify Your Email Address</h2>
      <p>Please click the link below to verify your email address:</p>
      <a href="${verificationUrl}" style="display: inline-block; padding: 10px 20px; background: #007bff; color: white; text-decoration: none; border-radius: 5px;">Verify Email</a>
      <p>If you did not create an account, please ignore this email.</p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject,
    html,
  });
};

module.exports = {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendEmailVerificationEmail,
};
