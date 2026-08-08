import Favorite from '../models/Favorite.js';

export const addFavorite = async (req, res) => {
  const favorite = await Favorite.findOneAndUpdate(
    { client: req.user._id, property: req.params.propertyId },
    { client: req.user._id, property: req.params.propertyId },
    { upsert: true, new: true },
  );
  return res.status(201).json({ success: true, message: 'Added to favorites', data: favorite });
};

export const removeFavorite = async (req, res) => {
  await Favorite.findOneAndDelete({ client: req.user._id, property: req.params.propertyId });
  return res.json({ success: true, message: 'Removed from favorites' });
};

export const getFavorites = async (req, res) => {
  const favorites = await Favorite.find({ client: req.user._id }).populate('property');
  return res.json({ success: true, message: 'Favorites fetched', data: favorites });
};
