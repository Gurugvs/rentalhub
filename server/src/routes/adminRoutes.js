import { Router } from 'express';
import {
  dashboard,
  getUsers,
  getClients,
  getOwners,
  getProperties,
  getPendingProperties,
  approveProperty,
  rejectProperty,
  deletePropertyAsAdmin,
  updateUserStatus,
  getAdminEnquiries,
} from '../controllers/adminController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = Router();
router.use(protect, authorize('admin'));

router.get('/dashboard', dashboard);
router.get('/users', getUsers);
router.get('/clients', getClients);
router.get('/owners', getOwners);
router.get('/properties', getProperties);
router.get('/properties/pending', getPendingProperties);
router.put('/properties/:id/approve', approveProperty);
router.put('/properties/:id/reject', rejectProperty);
router.delete('/properties/:id', deletePropertyAsAdmin);
router.put('/users/:id/status', updateUserStatus);
router.get('/enquiries', getAdminEnquiries);

export default router;
