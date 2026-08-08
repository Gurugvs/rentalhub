import mongoose from 'mongoose';

const propertySchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    rent: { type: Number, required: true, index: true },
    location: { type: String, required: true, index: true },
    city: { type: String, required: true, index: true },
    address: { type: String, required: true },
    propertyType: { type: String, required: true, index: true },
    bedrooms: { type: Number, required: true, index: true },
    bathrooms: { type: Number, required: true, index: true },
    area: { type: Number, required: true },
    furnishing: { type: String, enum: ['furnished', 'semi-furnished', 'unfurnished'], default: 'unfurnished', index: true },
    parking: { type: Boolean, default: false },
    facilities: [{ type: String }],
    images: [
      {
        url: String,
        publicId: String,
      },
    ],
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    availability: { type: String, enum: ['available', 'unavailable'], default: 'available', index: true },
  },
  { timestamps: true },
);

propertySchema.index({ title: 'text', location: 'text', city: 'text' });

export default mongoose.model('Property', propertySchema);
