const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');

/**
 * @desc    Client sends an inquiry / books a house visit
 * @route   POST /api/inquiries
 * @access  Private (Client / Admin)
 */
const createInquiry = async (req, res, next) => {
  try {
    const { propertyId, message, visitDate, clientName, clientPhone, clientEmail } = req.body;

    if (!propertyId || !message || !visitDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide property ID, inquiry message, and preferred visit date',
      });
    }

    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: 'Property not found',
      });
    }

    const inquiry = await Inquiry.create({
      propertyId,
      ownerId: property.ownerId,
      clientId: req.user.id,
      clientName: clientName || req.user.name,
      clientEmail: clientEmail || req.user.email,
      clientPhone: clientPhone || req.user.phone,
      message,
      visitDate: new Date(visitDate),
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      message: 'House visit request / inquiry sent to the property owner successfully!',
      inquiry,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get inquiries received by the logged-in owner
 * @route   GET /api/inquiries/owner
 * @access  Private (Owner / Admin)
 */
const getOwnerInquiries = async (req, res, next) => {
  try {
    const inquiries = await Inquiry.find({ ownerId: req.user.id })
      .populate('propertyId', 'title rent address city bhk images status')
      .populate('clientId', 'name email phone avatar')
      .sort({ createdAt: -1 });

    const total = inquiries.length;
    const pending = inquiries.filter((i) => i.status === 'pending').length;
    const accepted = inquiries.filter((i) => i.status === 'accepted').length;
    const rejected = inquiries.filter((i) => i.status === 'rejected').length;

    res.status(200).json({
      success: true,
      count: total,
      metrics: { total, pending, accepted, rejected },
      inquiries,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get inquiries submitted by the logged-in client
 * @route   GET /api/inquiries/client
 * @access  Private (Client)
 */
const getClientInquiries = async (req, res, next) => {
  try {
    const inquiries = await Inquiry.find({ clientId: req.user.id })
      .populate('propertyId', 'title rent address city bhk images status ownerId')
      .populate('ownerId', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Owner updates inquiry status (Accept / Reject / Complete)
 * @route   PATCH /api/inquiries/:id/status
 * @access  Private (Owner / Admin)
 */
const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status, ownerNotes } = req.body;

    if (!['pending', 'accepted', 'rejected', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid inquiry status. Must be pending, accepted, rejected, or completed.',
      });
    }

    const inquiry = await Inquiry.findById(req.params.id).populate('propertyId', 'title');

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
      });
    }

    if (inquiry.ownerId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to manage this inquiry',
      });
    }

    inquiry.status = status;
    if (ownerNotes !== undefined) inquiry.ownerNotes = ownerNotes;
    await inquiry.save();

    res.status(200).json({
      success: true,
      message: `Inquiry request marked as '${status}'`,
      inquiry,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createInquiry,
  getOwnerInquiries,
  getClientInquiries,
  updateInquiryStatus,
};
