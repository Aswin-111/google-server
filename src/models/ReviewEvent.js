import mongoose from 'mongoose';

const reviewEventSchema = new mongoose.Schema(
  {
    location: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true, index: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    isPositive: { type: Boolean, required: true } // 4-5 true, 1-3 false
  },
  { timestamps: true }
);

export default mongoose.model('ReviewEvent', reviewEventSchema);
