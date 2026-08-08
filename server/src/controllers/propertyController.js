import Property from '../models/Property.js';
import { uploadImages } from '../config/cloudinary.js';
import { sanitizeString } from '../utils/sanitize.js';

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const normalizePropertyBody = (body) => {
  const facilitiesInput = body.facilities;
  let facilities = facilitiesInput;
  if (typeof facilitiesInput === 'string') {
    try {
      facilities = JSON.parse(facilitiesInput);
    } catch {
      facilities = facilitiesInput.split(',').map((item) => item.trim()).filter(Boolean);
    }
  }

  return {
    ...body,
    rent: Number(body.rent),
    bedrooms: Number(body.bedrooms),
    bathrooms: Number(body.bathrooms),
    area: Number(body.area),
    parking: body.parking === true || body.parking === 'true',
    facilities: Array.isArray(facilities) ? facilities : [],
  };
};


export const listProperties = async (req, res) => {
  const {
    search,
    location,
    minRent,
    maxRent,
    propertyType,
    bedrooms,
    bathrooms,
    furnishing,
    availability,
    sort = 'newest',
  } = req.query;

  const safeSearch = sanitizeString(search);
  const safeLocation = sanitizeString(location);
  const safePropertyType = sanitizeString(propertyType);

  const filter = { status: 'approved' };
  if (safeSearch) filter.$text = { $search: safeSearch };
  if (safeLocation) filter.location = new RegExp(escapeRegex(safeLocation), 'i');
  if (safePropertyType) filter.propertyType = safePropertyType;
  if (bedrooms) filter.bedrooms = Number(bedrooms);
  if (bathrooms) filter.bathrooms = Number(bathrooms);
  if (furnishing) filter.furnishing = furnishing;
  if (availability) filter.availability = availability;
  if (minRent || maxRent) filter.rent = {};
  if (minRent) filter.rent.$gte = Number(minRent);
  if (maxRent) filter.rent.$lte = Number(maxRent);

  const sortMap = {
    newest: { createdAt: -1 },
    low_rent: { rent: 1 },
    high_rent: { rent: -1 },
  };

  const properties = await Property.find(filter)
    .sort(sortMap[sort] || sortMap.newest)
    .populate('owner', 'name email phone');

  return res.json({ success: true, message: 'Properties fetched', data: properties });
};

export const getPropertyById = async (req, res) => {
  const property = await Property.findById(req.params.id).populate('owner', 'name email phone');
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  return res.json({ success: true, message: 'Property fetched', data: property });
};

export const createProperty = async (req, res) => {
  const images = await uploadImages(req.files || []);
  const property = await Property.create({ ...normalizePropertyBody(req.body), images, owner: req.user._id, status: 'pending' });
  return res.status(201).json({ success: true, message: 'Property created and pending approval', data: property });
};

export const updateProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }

  let images = property.images;
  if ((req.files || []).length) images = await uploadImages(req.files);

  Object.assign(property, normalizePropertyBody(req.body), { images });
  if (req.user.role === 'owner') property.status = 'pending';
  await property.save();
  return res.json({ success: true, message: 'Property updated', data: property });
};

export const deleteProperty = async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }

  await property.deleteOne();
  return res.json({ success: true, message: 'Property deleted' });
};
