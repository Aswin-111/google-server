import User from '../models/User.js';
import Business from '../models/Business.js';

export const listBusinessesAdmin = async (req, res) => {
  const items = await Business.find({})
    .populate('owner', 'name email status role')
    .sort('-createdAt');
  res.json(items);
};

export const setBusinessActive = async (req, res) => {
  const { businessId } = req.params;
  const { isActive } = req.body || {};
  const biz = await Business.findById(businessId);
  if (!biz) return res.status(404).json({ message: 'Business not found' });
  biz.isActive = !!isActive;
  await biz.save();
  res.json(biz);
};

export const suspendUser = async (req, res) => {
  const { userId } = req.params;
  const { status } = req.body || {};
  if (!['active', 'suspended'].includes(status)) {
    return res.status(400).json({ message: 'status must be active|suspended' });
  }
  const user = await User.findByIdAndUpdate(userId, { status }, { new: true, runValidators: true });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ id: user._id, email: user.email, status: user.status });
};
