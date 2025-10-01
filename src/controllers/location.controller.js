import Location from '../models/Location.js';
import Feedback from '../models/Feedback.js';
import ReviewEvent from '../models/ReviewEvent.js';

export const getLocation = async (req, res) => {
  const loc = await Location.findById(req.params.locationId).populate('business');
  if (!loc) return res.status(404).json({ message: 'Location not found' });
  // only owner of business can view
  if (String(loc.business.owner) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  res.json(loc);
};

export const updateLocation = async (req, res) => {
  const loc = await Location.findById(req.params.locationId).populate('business');
  if (!loc) return res.status(404).json({ message: 'Location not found' });
  if (String(loc.business.owner) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

  const { name, address, googleReviewUrl, branding, isActive } = req.body || {};
  if (name !== undefined) loc.name = name;
  if (address !== undefined) loc.address = address;
  if (googleReviewUrl !== undefined) loc.googleReviewUrl = googleReviewUrl;
  if (branding !== undefined) loc.branding = { ...loc.branding, ...branding };
  if (isActive !== undefined) loc.isActive = !!isActive;

  await loc.save();
  res.json(loc);
};

export const getStats = async (req, res) => {
  const { locationId } = req.params;
  const loc = await Location.findById(locationId).populate('business');
  if (!loc) return res.status(404).json({ message: 'Location not found' });
  if (String(loc.business.owner) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

  // monthly positive review events (for simple “GMB growth proxy”)
  const monthly = await ReviewEvent.aggregate([
    { $match: { location: loc._id, isPositive: true } },
    { $group: { _id: { y: { $year: '$createdAt' }, m: { $month: '$createdAt' } }, count: { $sum: 1 } } },
    { $sort: { '_id.y': 1, '_id.m': 1 } }
  ]);

  res.json({
    counters: loc.counters,
    monthlyPositive: monthly.map(x => ({ year: x._id.y, month: x._id.m, count: x.count }))
  });
};

export const listFeedback = async (req, res) => {
  const { locationId } = req.params;
  const { page = 1, limit = 20 } = req.query;
  const loc = await Location.findById(locationId).populate('business');
  if (!loc) return res.status(404).json({ message: 'Location not found' });
  if (String(loc.business.owner) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Feedback.find({ location: loc._id }).sort('-createdAt').skip(skip).limit(Number(limit)),
    Feedback.countDocuments({ location: loc._id })
  ]);

  res.json({ total, page: Number(page), limit: Number(limit), items });
};
