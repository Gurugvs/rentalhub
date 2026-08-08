import User from '../models/User.js';
import { sanitizeString } from '../utils/sanitize.js';

export const getProfile = async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  return res.json({ success: true, message: 'Profile fetched', data: user });
};

export const updateProfile = async (req, res) => {
  const allowed = { name: sanitizeString(req.body.name), phone: sanitizeString(req.body.phone) };
  const user = await User.findByIdAndUpdate(req.user._id, allowed, { new: true }).select('-password');
  return res.json({ success: true, message: 'Profile updated', data: user });
};
