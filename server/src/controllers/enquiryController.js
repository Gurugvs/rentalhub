import mongoose from 'mongoose';
import Enquiry from '../models/Enquiry.js';
import Property from '../models/Property.js';
import { sanitizeString, sanitizeEmail } from '../utils/sanitize.js';

export const createEnquiry = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.body.propertyId)) {
    return res.status(400).json({ success: false, message: 'Invalid property ID' });
  }

  const property = await Property.findById(req.body.propertyId);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });

  const enquiry = await Enquiry.create({
    client: req.user._id,
    owner: property.owner,
    property: property._id,
    clientName: sanitizeString(req.body.clientName),
    clientEmail: sanitizeEmail(req.body.clientEmail),
    clientPhone: sanitizeString(req.body.clientPhone),
    message: sanitizeString(req.body.message),
  });

  return res.status(201).json({ success: true, message: 'Enquiry sent', data: enquiry });
};

export const getEnquiries = async (req, res) => {
  const query = req.user.role === 'owner' ? { owner: req.user._id } : { client: req.user._id };
  const enquiries = await Enquiry.find(query)
    .sort({ createdAt: -1 })
    .populate('property', 'title location rent')
    .populate('client', 'name email')
    .populate('owner', 'name email');
  return res.json({ success: true, message: 'Enquiries fetched', data: enquiries });
};

export const updateEnquiry = async (req, res) => {
  const enquiry = await Enquiry.findById(req.params.id);
  if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
  if (req.user.role !== 'owner' || enquiry.owner.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }

  enquiry.status = req.body.status || enquiry.status;
  await enquiry.save();
  return res.json({ success: true, message: 'Enquiry updated', data: enquiry });
};
