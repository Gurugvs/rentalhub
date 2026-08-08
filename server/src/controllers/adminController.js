import User from '../models/User.js';
import Property from '../models/Property.js';
import Enquiry from '../models/Enquiry.js';

export const dashboard = async (req, res) => {
  const [
    totalUsers,
    totalClients,
    totalOwners,
    totalProperties,
    pendingProperties,
    approvedProperties,
    totalEnquiries,
    recentUsers,
  ] = await Promise.all([
    User.countDocuments(),
    User.countDocuments({ role: 'client' }),
    User.countDocuments({ role: 'owner' }),
    Property.countDocuments(),
    Property.countDocuments({ status: 'pending' }),
    Property.countDocuments({ status: 'approved' }),
    Enquiry.countDocuments(),
    User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt'),
  ]);

  return res.json({
    success: true,
    message: 'Admin dashboard fetched',
    data: {
      totalUsers,
      totalClients,
      totalOwners,
      totalProperties,
      pendingProperties,
      approvedProperties,
      totalEnquiries,
      recentUsers,
    },
  });
};

export const getUsers = async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  return res.json({ success: true, message: 'Users fetched', data: users });
};

export const getClients = async (req, res) => {
  const users = await User.find({ role: 'client' }).select('-password').sort({ createdAt: -1 });
  return res.json({ success: true, message: 'Clients fetched', data: users });
};

export const getOwners = async (req, res) => {
  const users = await User.find({ role: 'owner' }).select('-password').sort({ createdAt: -1 });
  return res.json({ success: true, message: 'Owners fetched', data: users });
};

export const getProperties = async (req, res) => {
  const properties = await Property.find().populate('owner', 'name email').sort({ createdAt: -1 });
  return res.json({ success: true, message: 'Properties fetched', data: properties });
};

export const getPendingProperties = async (req, res) => {
  const properties = await Property.find({ status: 'pending' }).populate('owner', 'name email').sort({ createdAt: -1 });
  return res.json({ success: true, message: 'Pending properties fetched', data: properties });
};

export const approveProperty = async (req, res) => {
  const property = await Property.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  return res.json({ success: true, message: 'Property approved', data: property });
};

export const rejectProperty = async (req, res) => {
  const property = await Property.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  return res.json({ success: true, message: 'Property rejected', data: property });
};

export const deletePropertyAsAdmin = async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  await property.deleteOne();
  return res.json({ success: true, message: 'Property deleted' });
};

export const updateUserStatus = async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: !!req.body.isActive }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  return res.json({ success: true, message: 'User status updated', data: user });
};

export const getAdminEnquiries = async (req, res) => {
  const enquiries = await Enquiry.find().sort({ createdAt: -1 }).populate('property', 'title').populate('client', 'name').populate('owner', 'name');
  return res.json({ success: true, message: 'Enquiries fetched', data: enquiries });
};
