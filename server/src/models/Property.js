const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: [true, 'Please provide property title'],
      trim: true,
      maxlength: [120, 'Title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide property description'],
      maxlength: [3000, 'Description cannot exceed 3000 characters'],
    },
    propertyType: {
      type: String,
      required: [true, 'Please select property type'],
      enum: ['Apartment', 'Independent House', 'Villa', 'Studio', 'Penthouse', 'Duplex'],
      default: 'Apartment',
    },
    bhk: {
      type: String,
      required: [true, 'Please specify BHK'],
      enum: ['1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5+ BHK'],
      default: '2 BHK',
    },
    furnishedStatus: {
      type: String,
      enum: ['Fully-Furnished', 'Semi-Furnished', 'Unfurnished'],
      default: 'Semi-Furnished',
    },
    // Detailed room specs
    bedrooms: {
      type: Number,
      default: 2,
      min: 1,
    },
    bathrooms: {
      type: Number,
      default: 2,
      min: 1,
    },
    kitchen: {
      type: Number,
      default: 1,
      min: 1,
    },
    hall: {
      type: Number,
      default: 1,
      min: 0,
    },
    parking: {
      type: String,
      enum: ['Bike Only', 'Car Only', 'Bike & Car', 'None', 'Covered Reserved'],
      default: 'Bike & Car',
    },
    areaSqFt: {
      type: Number,
      required: [true, 'Please specify area in square feet'],
      min: 100,
    },
    roomSizeSqFt: {
      type: Number,
      default: null,
      min: [50, 'Room size must be at least 50 sq.ft'],
    },
    // Pricing
    rent: {
      type: Number,
      required: [true, 'Please specify monthly rent'],
      min: 1000,
    },
    deposit: {
      type: Number,
      required: [true, 'Please specify security deposit'],
      default: 0,
    },
    maintenance: {
      type: Number,
      default: 0,
    },
    // Amenities
    amenities: {
      type: [String],
      default: ['Wi-Fi', 'Water Supply', 'Power Backup'],
    },
    // Location Details
    address: {
      type: String,
      required: [true, 'Please provide street address'],
    },
    city: {
      type: String,
      required: [true, 'Please provide city'],
      trim: true,
      default: 'Chennai',
    },
    state: {
      type: String,
      required: [true, 'Please provide state'],
      trim: true,
      default: 'Tamil Nadu',
    },
    pincode: {
      type: String,
      required: [true, 'Please provide pincode'],
      trim: true,
      default: '600096',
    },
    mapLocation: {
      lat: {
        type: Number,
        default: 13.0827,
      },
      lng: {
        type: Number,
        default: 80.2707,
      },
      addressString: {
        type: String,
        default: '',
      },
    },
    // Media
    images: {
      type: [String],
      required: [true, 'Please upload at least one image'],
      validate: {
        validator: function (v) {
          return Array.isArray(v) && v.length > 0;
        },
        message: 'A property must have at least one image',
      },
    },
    video: {
      type: String,
      default: '',
    },
    floorPlan: {
      type: String,
      default: '',
    },
    virtualTour: {
      type: String,
      default: '',
    },
    // Status and Moderation
    status: {
      type: String,
      enum: ['available', 'reserved', 'rented'],
      default: 'available',
    },
    approvalStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'approved', // Auto-approved or pending by admin
    },
    rejectionReason: {
      type: String,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    viewsCount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Search indexing for fast queries
propertySchema.index({ city: 'text', title: 'text', description: 'text', address: 'text' });

module.exports = mongoose.model('Property', propertySchema);
