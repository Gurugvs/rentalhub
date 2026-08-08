import { Router } from 'express';
import { addFavorite, removeFavorite, getFavorites } from '../controllers/favoriteController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();
router.use(protect, authorize('client'));
router.post('/:propertyId', addFavorite);
router.delete('/:propertyId', removeFavorite);
router.get('/', getFavorites);

export default router;
