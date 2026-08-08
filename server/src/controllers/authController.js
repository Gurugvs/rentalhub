import crypto from 'crypto';
import User from '../models/User.js';
import OTPVerification from '../models/OTPVerification.js';
import { signToken } from '../utils/token.js';
import { generateOTP } from '../utils/otp.js';
import { sendOTPEmail } from '../services/emailService.js';
import { sanitizeEmail } from '../utils/sanitize.js';

const OTP_EXPIRY_MINUTES = Number(process.env.OTP_EXPIRY_MINUTES || 10);
const MAX_OTP_ATTEMPTS = Number(process.env.OTP_MAX_ATTEMPTS || 5);

const issueOTP = async (userId, email) => {
  const otp = generateOTP();
  await OTPVerification.findOneAndUpdate(
    { user: userId },
    { otp, attempts: 0, expiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000) },
    { upsert: true, new: true },
  );
  await sendOTPEmail(email, otp);
};

export const register = async (req, res) => {
  const { name, password, role, phone } = req.body;
  const email = sanitizeEmail(req.body.email);
  const existing = await User.findOne({ email });
  if (existing) return res.status(409).json({ success: false, message: 'Email already in use' });

  const user = await User.create({ name, email, password, role: role || 'client', phone });
  await issueOTP(user._id, user.email);
  res.status(201).json({ success: true, message: 'Registered. Verify OTP sent to email.', data: { userId: user._id } });
};

export const verifyOtp = async (req, res) => {
  const email = sanitizeEmail(req.body.email);
  const { otp } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });

  const otpDoc = await OTPVerification.findOne({ user: user._id });
  if (!otpDoc) return res.status(400).json({ success: false, message: 'OTP not found' });
  if (otpDoc.attempts >= MAX_OTP_ATTEMPTS) return res.status(429).json({ success: false, message: 'Maximum OTP attempts exceeded' });
  if (otpDoc.expiresAt < new Date()) return res.status(400).json({ success: false, message: 'OTP expired' });

  if (otpDoc.otp !== otp) {
    otpDoc.attempts += 1;
    await otpDoc.save();
    return res.status(400).json({ success: false, message: 'Invalid OTP' });
  }

  user.isVerified = true;
  await user.save();
  await OTPVerification.deleteOne({ user: user._id });
  return res.json({ success: true, message: 'Email verified successfully' });
};

export const resendOtp = async (req, res) => {
  const email = sanitizeEmail(req.body.email);
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  if (user.isVerified) return res.status(400).json({ success: false, message: 'User is already verified' });

  await issueOTP(user._id, user.email);
  return res.json({ success: true, message: 'OTP resent successfully' });
};

export const login = async (req, res) => {
  const email = sanitizeEmail(req.body.email);
  const { password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
  if (!user.isActive) return res.status(403).json({ success: false, message: 'User account is deactivated' });
  if (!user.isVerified) return res.status(403).json({ success: false, message: 'Please verify your email first' });

  const token = signToken(user);
  const safeUser = { id: user._id, name: user.name, email: user.email, role: user.role };
  return res.json({ success: true, message: 'Login successful', data: { token, user: safeUser } });
};

export const forgotPassword = async (req, res) => {
  const email = sanitizeEmail(req.body.email);
  const user = await User.findOne({ email });
  if (!user) return res.json({ success: true, message: 'If email exists, reset instructions are sent' });

  const resetToken = crypto.randomBytes(20).toString('hex');
  user.resetPasswordToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  user.resetPasswordExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
  await user.save();

  if (process.env.NODE_ENV !== 'production') {
    console.log(`[DEV RESET TOKEN] ${email}: ${resetToken}`);
  }

  return res.json({ success: true, message: 'If email exists, reset instructions are sent' });
};

export const resetPassword = async (req, res) => {
  const { token, password } = req.body;
  const hashed = crypto.createHash('sha256').update(token).digest('hex');
  const user = await User.findOne({ resetPasswordToken: hashed, resetPasswordExpiresAt: { $gt: new Date() } }).select('+password');
  if (!user) return res.status(400).json({ success: false, message: 'Reset token is invalid or expired' });

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpiresAt = undefined;
  await user.save();
  return res.json({ success: true, message: 'Password reset successful' });
};

export const logout = async (req, res) => {
  return res.json({ success: true, message: 'Logged out successfully' });
};
