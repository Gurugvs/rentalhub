
/**
 * Generate a 6-digit numeric OTP
 * @returns {string} 6-digit string
 */
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/**
 * Get OTP expiration date (default 10 minutes from now)
 * @param {number} minutes
 * @returns {Date}
 */
const getOTPExpiry = (minutes = 10) => {
  return new Date(Date.now() + minutes * 60 * 1000);
};

module.exports = { generateOTP, getOTPExpiry };
