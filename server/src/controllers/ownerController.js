import Property from '../models/Property.js';
import Enquiry from '../models/Enquiry.js';

export const getOwnerProperties = async (req, res) => {
  const properties = await Property.find({ owner: req.user._id }).sort({ createdAt: -1 });
  return res.json({ success: true, message: 'Owner properties fetched', data: properties });
};

export const getOwnerEnquiries = async (req, res) => {
  const enquiries = await Enquiry.find({ owner: req.user._id }).sort({ createdAt: -1 }).populate('property', 'title');
  return res.json({ success: true, message: 'Owner enquiries fetched', data: enquiries });
};
