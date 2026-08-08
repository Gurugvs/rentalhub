import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema(
  {
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    property: { type: mongoose.Schema.Types.ObjectId, ref: 'Property', required: true, index: true },
  },
  { timestamps: true },
);

favoriteSchema.index({ client: 1, property: 1 }, { unique: true });

export default mongoose.model('Favorite', favoriteSchema);
