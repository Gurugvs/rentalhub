const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');
const Favorite = require('../models/Favorite');

/**
 * @desc    Get all properties with rich search, filters & pagination
 * @route   GET /api/properties
 * @access  Public
 */
const getProperties = async (req, res, next) => {
  try {
    const {
      search,
      city,
      propertyType,
      bhk,
      furnishedStatus,
      minRent,
      maxRent,
      amenities,
      status,
      sort,
      page = 1,
      limit = 12,
    } = req.query;

    const query = { approvalStatus: 'approved' };

    // Search query (keyword or location)
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (city && city !== 'All') {
      query.city = { $regex: new RegExp(`^${city.trim()}$`, 'i') };
    }

    if (propertyType && propertyType !== 'All') {
      query.propertyType = propertyType;
    }

    if (bhk && bhk !== 'All') {
      query.bhk = bhk;
    }

    if (furnishedStatus && furnishedStatus !== 'All') {
      query.furnishedStatus = furnishedStatus;
    }

    if (status && status !== 'All') {
      query.status = status;
    } else {
      // Default show available or all
      query.status = { $in: ['available', 'reserved'] };
    }

    // Price filtering
    if (minRent || maxRent) {
      query.rent = {};
      if (minRent) query.rent.$gte = Number(minRent);
      if (maxRent) query.rent.$lte = Number(maxRent);
    }

    // Amenities filtering
    if (amenities) {
      const amenitiesList = Array.isArray(amenities)
        ? amenities
        : amenities.split(',').map((a) => a.trim());
      if (amenitiesList.length > 0) {
        query.amenities = { $all: amenitiesList };
      }
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'price-low') {
      sortOption = { rent: 1 };
    } else if (sort === 'price-high') {
      sortOption = { rent: -1 };
    } else if (sort === 'popular') {
      sortOption = { viewsCount: -1, createdAt: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate('ownerId', 'name email phone avatar')
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      totalPages: Math.ceil(total / limitNum),
      currentPage: pageNum,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get featured properties for homepage
 * @route   GET /api/properties/featured
 * @access  Public
 */
const getFeaturedProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({
      approvalStatus: 'approved',
      status: 'available',
    })
      .populate('ownerId', 'name email phone avatar')
      .sort({ featured: -1, viewsCount: -1, createdAt: -1 })
      .limit(8);

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get latest properties
 * @route   GET /api/properties/latest
 * @access  Public
 */
const getLatestProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({
      approvalStatus: 'approved',
    })
      .populate('ownerId', 'name email phone avatar')
      .sort({ createdAt: -1 })
      .limit(8);

    res.status(200).json({
      success: true,
      count: properties.length,
      properties,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single property by ID
 * @route   GET /api/properties/:id
 * @access  Public
 */
const getPropertyById = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      'ownerId',
      'name email phone avatar createdAt bio'
    );

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Increment views count
    property.viewsCount = (property.viewsCount || 0) + 1;
    await property.save({ validateBeforeSave: false });

    res.status(200).json({
      success: true,
      property,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new property (Owner only)
 * @route   POST /api/properties
 * @access  Private (Owner / Admin)
 */
const createProperty = async (req, res, next) => {
  try {
    const propertyData = { ...req.body };
    propertyData.ownerId = req.user.id;

    // Handle amenities if passed as JSON string
    if (typeof propertyData.amenities === 'string') {
      try {
        propertyData.amenities = JSON.parse(propertyData.amenities);
      } catch (e) {
        propertyData.amenities = propertyData.amenities.split(',').map((a) => a.trim());
      }
    }

    // Handle mapLocation if passed as string
    if (typeof propertyData.mapLocation === 'string') {
      try {
        propertyData.mapLocation = JSON.parse(propertyData.mapLocation);
      } catch (e) {
        propertyData.mapLocation = { lat: 19.076, lng: 72.8777, addressString: propertyData.address || '' };
      }
    }

    // Handle file uploads if present
    let images = [];
    if (req.files && req.files.images && req.files.images.length > 0) {
      images = req.files.images.map((f) => f.path || f.secure_url || `/uploads/${f.filename}`);
    } else if (propertyData.images) {
      if (Array.isArray(propertyData.images)) {
        images = propertyData.images;
      } else if (typeof propertyData.images === 'string') {
        try {
          images = JSON.parse(propertyData.images);
        } catch (e) {
          images = [propertyData.images];
        }
      }
    }

    // Fallback high-res image if none provided
    if (!images || images.length === 0) {
      images = [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      ];
    }
    propertyData.images = images;

    // Handle floorplan or video files
    if (req.files && req.files.floorPlan && req.files.floorPlan[0]) {
      propertyData.floorPlan =
        req.files.floorPlan[0].path ||
        req.files.floorPlan[0].secure_url ||
        `/uploads/${req.files.floorPlan[0].filename}`;
    }
    if (req.files && req.files.video && req.files.video[0]) {
      propertyData.video =
        req.files.video[0].path ||
        req.files.video[0].secure_url ||
        `/uploads/${req.files.video[0].filename}`;
    }

    // Set approval status (Admin creates are auto-approved, owners default approved/ready)
    propertyData.approvalStatus = 'approved';

    const property = await Property.create(propertyData);

    res.status(201).json({
      success: true,
      message: 'Property listed successfully!',
      property,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update property
 * @route   PUT /api/properties/:id
 * @access  Private (Owner / Admin)
 */
const updateProperty = async (req, res, next) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    // Ensure user is owner or admin
    if (property.ownerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to edit this property',
      });
    }

    const updates = { ...req.body };

    // Parse stringified amenities/location if provided
    if (typeof updates.amenities === 'string') {
      try {
        updates.amenities = JSON.parse(updates.amenities);
      } catch (e) {
        updates.amenities = updates.amenities.split(',').map((a) => a.trim());
      }
    }
    if (typeof updates.mapLocation === 'string') {
      try {
        updates.mapLocation = JSON.parse(updates.mapLocation);
      } catch (e) {}
    }

    // Handle newly uploaded files
    if (req.files && req.files.images && req.files.images.length > 0) {
      const newImages = req.files.images.map((f) => f.path || f.secure_url || `/uploads/${f.filename}`);
      updates.images = [...(updates.images || property.images), ...newImages];
    }

    property = await Property.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: 'Property updated successfully',
      property,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete property
 * @route   DELETE /api/properties/:id
 * @access  Private (Owner / Admin)
 */
const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    if (property.ownerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this property',
      });
    }

    await Property.findByIdAndDelete(req.params.id);

    // Clean up related inquiries & favorites
    await Inquiry.deleteMany({ propertyId: req.params.id });
    await Favorite.deleteMany({ propertyId: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Property deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update property status (Available, Reserved, Rented)
 * @route   PATCH /api/properties/:id/status
 * @access  Private (Owner / Admin)
 */
const updatePropertyStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['available', 'reserved', 'rented'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be available, reserved, or rented.',
      });
    }

    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    if (property.ownerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to modify this property status',
      });
    }

    property.status = status;
    await property.save();

    res.status(200).json({
      success: true,
      message: `Property status updated to '${status}'`,
      property,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all properties owned by current logged-in owner
 * @route   GET /api/properties/owner/my-properties
 * @access  Private (Owner)
 */
const getOwnerProperties = async (req, res, next) => {
  try {
    const properties = await Property.find({ ownerId: req.user.id }).sort({
      createdAt: -1,
    });

    const total = properties.length;
    const available = properties.filter((p) => p.status === 'available').length;
    const rented = properties.filter((p) => p.status === 'rented').length;
    const reserved = properties.filter((p) => p.status === 'reserved').length;
    const pending = properties.filter((p) => p.approvalStatus === 'pending').length;

    res.status(200).json({
      success: true,
      count: total,
      metrics: { total, available, rented, reserved, pending },
      properties,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProperties,
  getFeaturedProperties,
  getLatestProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  updatePropertyStatus,
  getOwnerProperties,
};
