import Business from '../models/Business.js';
import Location from '../models/Location.js';
import { slugify } from '../utils/slugify.js';

export const createBusiness = async (req, res) => {
  const { name } = req.body || {};
  if (!name) return res.status(400).json({ message: 'name required' });

  const business = await Business.create({ owner: req.user.id, name });
  res.status(201).json(business);
};

export const listBusinesses = async (req, res) => {
  const businesses = await Business.find({ owner: req.user.id }).sort('-createdAt');
  res.json(businesses);
};

export const createLocation = async (req, res) => {
  const { businessId } = req.params;
  const { name, address, googleReviewUrl, slug, branding } = req.body || {};

  if (!name || !googleReviewUrl) return res.status(400).json({ message: 'name and googleReviewUrl required' });

  const biz = await Business.findOne({ _id: businessId, owner: req.user.id });
  if (!biz) return res.status(404).json({ message: 'Business not found' });

  const base = slug ? slug : `${biz.name}-${name}`;
  let publicSlug = slugify(base);
  if (!publicSlug) publicSlug = slugify(`loc-${Date.now()}`);

  // ensure unique
  let candidate = publicSlug, i = 1;
  while (await Location.findOne({ publicSlug: candidate })) {
    candidate = `${publicSlug}-${i++}`;
  }
  publicSlug = candidate;

  const location = await Location.create({
    business: biz._id, name, address, publicSlug, googleReviewUrl, branding
  });

  res.status(201).json(location);
};

export const listLocationsByBusiness = async (req, res) => {
  const { businessId } = req.params;
  const biz = await Business.findOne({ _id: businessId, owner: req.user.id });
  if (!biz) return res.status(404).json({ message: 'Business not found' });

  const locations = await Location.find({ business: biz._id }).sort('-createdAt');
  res.json(locations);
};
