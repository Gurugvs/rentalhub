import { Router } from 'express';
import { body } from 'express-validator';
import { createEnquiry, getEnquiries, updateEnquiry } from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = Router();
router.use(protect);

router.post('/', authorize('client'), [body('propertyId').notEmpty(), body('clientName').notEmpty(), body('clientEmail').isEmail(), body('clientPhone').notEmpty(), body('message').isLength({ min: 5 })], validate, createEnquiry);
router.get('/', authorize('client', 'owner'), getEnquiries);
router.put('/:id', authorize('owner'), updateEnquiry);

export default router;
