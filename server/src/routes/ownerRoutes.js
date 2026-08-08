import { Router } from 'express';
import { getOwnerProperties, getOwnerEnquiries } from '../controllers/ownerController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();
router.use(protect, authorize('owner'));
router.get('/properties', getOwnerProperties);
router.get('/enquiries', getOwnerEnquiries);

export default router;
