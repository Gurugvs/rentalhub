const express = require('express');
const router = express.Router();
const {
  getAdminDashboard,
  getUsers,
  toggleUserSuspension,
  deleteUser,
  getAdminProperties,
  updatePropertyApproval,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All admin routes require admin role
router.use(protect, authorize('admin'));

router.get('/dashboard', getAdminDashboard);
router.get('/users', getUsers);
router.patch('/users/:id/suspend', toggleUserSuspension);
router.delete('/users/:id', deleteUser);

router.get('/properties', getAdminProperties);
router.patch('/properties/:id/approval', updatePropertyApproval);

module.exports = router;
