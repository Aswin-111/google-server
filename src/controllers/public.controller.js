import Location from '../models/Location.js';
import Feedback from '../models/Feedback.js';
import ReviewEvent from '../models/ReviewEvent.js';

/**
 * GET /p/:slug
 * Returns public page config (logo, greeting, etc.)
 */
export const getPublicConfig = async (req, res) => {
  const { slug } = req.params;
  const loc = await Location.findOne({ publicSlug: slug, isActive: true });
  if (!loc) return res.status(404).json({ message: 'Not found' });

  // count a visit (naive)
  await Location.updateOne({ _id: loc._id }, { $inc: { 'counters.visits': 1 } });

  const { logoUrl, themeColor, greeting, thankYouText } = loc.branding || {};
  res.json({
    locationId: String(loc._id),
    branding: { logoUrl, themeColor, greeting, thankYouText },
    ask: 'How would you rate your experience?',
    ratingRange: [1, 5]
  });
};

/**
 * POST /p/:slug/rate
 * Body: { rating: 1..5, message?, contactEmail?, contactPhone? }
 * Returns:
 *  - { action: 'redirect', url: googleReviewUrl } for 4-5 stars
 *  - { action: 'collect', message: thankYouText } for 1-3 stars
 */
export const submitRating = async (req, res) => {
  const { slug } = req.params;
  const { rating, message, contactEmail, contactPhone } = req.body || {};
  const r = Number(rating);
  if (!r || r < 1 || r > 5) return res.status(400).json({ message: 'rating 1..5 required' });

  const loc = await Location.findOne({ publicSlug: slug, isActive: true });
  if (!loc) return res.status(404).json({ message: 'Not found' });

  const isPositive = r >= 4;

  // record event (for analytics)
  await ReviewEvent.create({ location: loc._id, rating: r, isPositive });

  if (isPositive) {
    await Location.updateOne({ _id: loc._id }, { $inc: { 'counters.positives': 1 } });
    return res.json({ action: 'redirect', url: loc.googleReviewUrl });
  } else {
    await Feedback.create({ location: loc._id, rating: r, message, contactEmail, contactPhone });
    await Location.updateOne({ _id: loc._id }, { $inc: { 'counters.negatives': 1 } });
    const thankYou = loc.branding?.thankYouText || 'Thank you for your feedback!';
    return res.json({ action: 'collect', message: thankYou });
  }
};
