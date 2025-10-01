import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    location: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true, index: true },
    rating: { type: Number, min: 1, max: 3, required: true },
    message: { type: String, default: '' },
    contactEmail: { type: String },
    contactPhone: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model('Feedback', feedbackSchema);
