import mongoose from 'mongoose';

const labSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'BEGINNER' },
    estimatedMinutes: { type: Number, default: 15 },
    xpReward: { type: Number, default: 150 },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String }
  },
  { timestamps: true }
);

export const Lab = mongoose.model('Lab', labSchema);
