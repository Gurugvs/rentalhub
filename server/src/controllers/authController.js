const User = require('../models/User');
const { generateOTP, getOTPExpiry } = require('../utils/otpGenerator');
const sendEmail = require('../utils/sendEmail');

// Maximum failed OTP attempts before lock
const MAX_OTP_ATTEMPTS = 5;
const MAX_RESEND_LIMIT = 5;

/**
 * @desc    Register a new Owner or Client with 6-digit OTP
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { name, email, phone, password, role } = req.body;

    if (!name || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide full name, email, phone number, and password',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    let existingUser = await User.findOne({ email: cleanEmail });

    // Generate 6-digit OTP and 10 min expiration
    const otp = generateOTP();
    const otpExpires = getOTPExpiry(10);

    if (existingUser) {
      if (existingUser.isVerified) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email is already registered and verified. Please log in.',
        });
      }

      // If user registered earlier but did not verify, update their details & OTP
      existingUser.name = name;
      existingUser.phone = phone;
      existingUser.password = password;
      existingUser.role = role === 'owner' ? 'owner' : 'client';
      existingUser.otp = otp;
      existingUser.otpExpires = otpExpires;
      existingUser.otpAttempts = 0;
      existingUser.resendCount = 0;
      await existingUser.save();

      await sendEmail({
        email: cleanEmail,
        subject: 'RentalHub - Verify Your Email (OTP)',
        otp,
        type: 'verification',
      });

      return res.status(200).json({
        success: true,
        message: 'A verification code has been resent to your email. Please verify to activate your account.',
        email: cleanEmail,
        role: existingUser.role,
        devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
      });
    }

    // Create user
    const newUser = await User.create({
      name,
      email: cleanEmail,
      phone,
      password,
      role: role === 'owner' ? 'owner' : 'client',
      isVerified: false,
      otp,
      otpExpires,
      otpAttempts: 0,
      resendCount: 0,
    });

    // Send OTP Email
    await sendEmail({
      email: cleanEmail,
      subject: 'RentalHub - Verify Your Email (OTP)',
      otp,
      type: 'verification',
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful! A 6-digit OTP has been sent to your email. Please verify to activate your account.',
      email: cleanEmail,
      role: newUser.role,
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Verify OTP and activate account
 * @route   POST /api/auth/verify-otp
 * @access  Public
 */
const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: 'Please provide your email address and 6-digit verification OTP',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail }).select('+otp +password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found matching this email address',
      });
    }

    if (user.isVerified) {
      const token = user.getSignedJwtToken();
      return res.status(200).json({
        success: true,
        message: 'Account is already verified. Logged in successfully.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatar: user.avatar,
          isVerified: true,
        },
      });
    }

    // Check maximum attempts
    if (user.otpAttempts >= MAX_OTP_ATTEMPTS) {
      return res.status(429).json({
        success: false,
        message: 'Maximum verification attempts exceeded. Please request a new OTP code.',
      });
    }

    // Check OTP expiration
    if (!user.otpExpires || new Date() > new Date(user.otpExpires)) {
      return res.status(400).json({
        success: false,
        message: 'Verification code has expired. Please request a new OTP.',
      });
    }

    // Verify OTP Match
    if (user.otp !== otp.toString().trim()) {
      user.otpAttempts += 1;
      await user.save();
      const remainingAttempts = MAX_OTP_ATTEMPTS - user.otpAttempts;
      return res.status(400).json({
        success: false,
        message: `Invalid verification code. ${remainingAttempts > 0 ? remainingAttempts + ' attempts remaining.' : 'Please resend OTP.'}`,
      });
    }

    // Successful Verification — use null to properly clear fields in MongoDB
    user.isVerified = true;
    user.otp = null;
    user.otpExpires = null;
    user.otpAttempts = 0;
    user.resendCount = 0;
    await user.save();

    const token = user.getSignedJwtToken();

    res.status(200).json({
      success: true,
      message: 'Email verified successfully! Welcome to RentalHub.',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
        isVerified: true,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Resend OTP to email with rate limits
 * @route   POST /api/auth/send-otp
 * @access  Public
 */
const sendOtp = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email to receive verification code',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail }).select('+otp');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found with this email',
      });
    }

    // Auto-reset resendCount if the last OTP was sent more than 15 minutes ago
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
    if (user.otpExpires && new Date(user.otpExpires) < fifteenMinutesAgo) {
      user.resendCount = 0;
    }

    if (user.resendCount >= MAX_RESEND_LIMIT) {
      return res.status(429).json({
        success: false,
        message: 'Maximum OTP resend limit reached. Please wait 15 minutes before requesting a new code.',
      });
    }

    const otp = generateOTP();
    const otpExpires = getOTPExpiry(10);

    user.otp = otp;
    user.otpExpires = otpExpires;
    user.otpAttempts = 0;
    user.resendCount += 1;
    await user.save();

    await sendEmail({
      email: cleanEmail,
      subject: 'RentalHub - New Verification Code (OTP)',
      otp,
      type: 'verification',
    });

    res.status(200).json({
      success: true,
      message: `A new 6-digit OTP has been dispatched to ${cleanEmail}.`,
      resendsLeft: MAX_RESEND_LIMIT - user.resendCount,
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login User
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please enter both email and password',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials',
      });
    }

    // Verify Password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password credentials',
      });
    }

    // Ensure account is verified (admin is auto-verified)
    if (!user.isVerified && user.role !== 'admin') {
      // Auto-trigger a fresh OTP and reset counters so user can resend
      const otp = generateOTP();
      user.otp = otp;
      user.otpExpires = getOTPExpiry(10);
      user.otpAttempts = 0;
      user.resendCount = 1; // count this auto-send as the first resend
      await user.save();

      await sendEmail({
        email: cleanEmail,
        subject: 'RentalHub - Account Verification Required (OTP)',
        otp,
        type: 'verification',
      });

      return res.status(403).json({
        success: false,
        requiresVerification: true,
        email: cleanEmail,
        role: user.role,
        message: 'Your email address is not yet verified. A new 6-digit OTP has been sent to your email.',
        devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
      });
    }

    // Check if account is suspended
    if (user.isSuspended) {
      return res.status(403).json({
        success: false,
        message: 'Your account is currently suspended. Please contact the RentalHub admin.',
      });
    }

    const token = user.getSignedJwtToken();

    res.status(200).json({
      success: true,
      message: `Welcome back, ${user.name}!`,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Forgot Password - Send OTP
 * @route   POST /api/auth/forgot-password
 * @access  Public
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide the email associated with your account',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found with this email address',
      });
    }

    const otp = generateOTP();
    user.otp = otp;
    user.otpExpires = getOTPExpiry(10);
    user.otpAttempts = 0;
    await user.save();

    await sendEmail({
      email: cleanEmail,
      subject: 'RentalHub - Password Reset OTP',
      otp,
      type: 'reset',
    });

    res.status(200).json({
      success: true,
      message: `A password reset OTP has been sent to ${cleanEmail}.`,
      email: cleanEmail,
      devOtp: process.env.NODE_ENV !== 'production' ? otp : undefined,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Reset Password with OTP
 * @route   POST /api/auth/reset-password
 * @access  Public
 */
const resetPassword = async (req, res, next) => {
  try {
    const { email, otp, newPassword } = req.body;

    if (!email || !otp || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email, verification OTP, and new password',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters in length',
      });
    }

    const cleanEmail = email.toLowerCase().trim();
    const user = await User.findOne({ email: cleanEmail }).select('+otp +password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account registered with this email',
      });
    }

    if (!user.otpExpires || new Date() > new Date(user.otpExpires)) {
      return res.status(400).json({
        success: false,
        message: 'The reset OTP code has expired. Please request a new code.',
      });
    }

    if (user.otp !== otp.toString().trim()) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP code.',
      });
    }

    // Update password (pre-save hook hashes with bcrypt)
    // Use null instead of undefined to properly clear fields in MongoDB
    user.password = newPassword;
    user.otp = null;
    user.otpExpires = null;
    user.otpAttempts = 0;
    user.isVerified = true;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Your password has been reset successfully! You can now log in.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get Current Logged in User Profile
 * @route   GET /api/auth/me
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update Profile Details
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateProfile = async (req, res, next) => {
  try {
    const { name, phone, bio, avatar } = req.body;
    const user = await User.findById(req.user.id);

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (bio !== undefined) user.bio = bio;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.avatar,
        bio: user.bio,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  verifyOtp,
  sendOtp,
  login,
  forgotPassword,
  resetPassword,
  getMe,
  updateProfile,
};
