import { Router } from 'express';
import multer from 'multer';
import {
  listProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../controllers/propertyController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', listProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, authorize('owner', 'admin'), upload.array('images', 8), createProperty);
router.put('/:id', protect, authorize('owner', 'admin'), upload.array('images', 8), updateProperty);
router.delete('/:id', protect, authorize('owner', 'admin'), deleteProperty);

export default router;
