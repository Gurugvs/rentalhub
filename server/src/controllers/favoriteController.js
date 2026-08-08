const Favorite = require('../models/Favorite');
const Property = require('../models/Property');

/**
 * @desc    Toggle favorite on a property for current client
 * @route   POST /api/favorites/:propertyId
 * @access  Private (Client / Admin)
 */
const toggleFavorite = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    const existing = await Favorite.findOne({
      clientId: req.user.id,
      propertyId,
    });

    if (existing) {
      await Favorite.findByIdAndDelete(existing._id);
      return res.status(200).json({
        success: true,
        isFavorited: false,
        message: 'Removed from your favorites',
      });
    }

    await Favorite.create({
      clientId: req.user.id,
      propertyId,
    });

    res.status(201).json({
      success: true,
      isFavorited: true,
      message: 'Saved to your favorites!',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all favorite properties for current client
 * @route   GET /api/favorites
 * @access  Private (Client / Admin)
 */
const getMyFavorites = async (req, res, next) => {
  try {
    const favorites = await Favorite.find({ clientId: req.user.id })
      .populate({
        path: 'propertyId',
        populate: { path: 'ownerId', select: 'name email phone avatar' },
      })
      .sort({ createdAt: -1 });

    const validFavorites = favorites
      .filter((f) => f.propertyId != null)
      .map((f) => f.propertyId);

    res.status(200).json({
      success: true,
      count: validFavorites.length,
      favorites: validFavorites,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  toggleFavorite,
  getMyFavorites,
};
