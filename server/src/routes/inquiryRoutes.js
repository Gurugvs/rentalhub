const express = require('express');
const router = express.Router();
const {
  createInquiry,
  getOwnerInquiries,
  getClientInquiries,
  updateInquiryStatus,
} = require('../controllers/inquiryController');
const { protect, authorize } = require('../middleware/auth');

// Client creates inquiry
router.post('/', protect, createInquiry);

// Owner views inquiries received
router.get('/owner', protect, authorize('owner', 'admin'), getOwnerInquiries);

// Client views inquiries they sent
router.get('/client', protect, getClientInquiries);

// Owner updates status (accept/reject/complete)
router.patch('/:id/status', protect, authorize('owner', 'admin'), updateInquiryStatus);

module.exports = router;
