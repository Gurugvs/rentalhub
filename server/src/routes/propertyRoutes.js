const express = require('express');
const router = express.Router();
const {
  getProperties,
  getFeaturedProperties,
  getLatestProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  updatePropertyStatus,
  getOwnerProperties,
} = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

const propertyUploadFields = upload.fields([
  { name: 'images', maxCount: 10 },
  { name: 'video', maxCount: 1 },
  { name: 'floorPlan', maxCount: 1 },
]);

// Public property routes
router.get('/', getProperties);
router.get('/featured', getFeaturedProperties);
router.get('/latest', getLatestProperties);

// Owner protected list
router.get('/owner/my-properties', protect, authorize('owner'), getOwnerProperties);

// Single property view
router.get('/:id', getPropertyById);

// Owner & Admin actions
router.post('/', protect, authorize('owner', 'admin'), propertyUploadFields, createProperty);
router.put('/:id', protect, authorize('owner', 'admin'), propertyUploadFields, updateProperty);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteProperty);
router.patch('/:id/status', protect, authorize('owner', 'admin'), updatePropertyStatus);

module.exports = router;
