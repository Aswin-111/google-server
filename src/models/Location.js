import mongoose from 'mongoose';

const brandingSchema = new mongoose.Schema(
  {
    logoUrl: String,
    themeColor: String,
    greeting: { type: String, default: 'How would you rate your experience?' },
    thankYouText: { type: String, default: 'Thank you for your feedback!' }
  },
  { _id: false }
);

const locationSchema = new mongoose.Schema(
  {
    business: { type: mongoose.Schema.Types.ObjectId, ref: 'Business', required: true, index: true },
    name: { type: String, required: true, trim: true },
    address: String,
    publicSlug: { type: String, required: true, unique: true, index: true }, // e.g. yourbiz-main-branch
    googleReviewUrl: { type: String, required: true }, // owner-provided direct link to GMB "Write a review" page
    branding: { type: brandingSchema, default: {} },
    counters: {
      visits: { type: Number, default: 0 },
      positives: { type: Number, default: 0 },
      negatives: { type: Number, default: 0 }
    },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model('Location', locationSchema);
