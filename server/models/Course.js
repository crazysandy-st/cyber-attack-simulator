import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    level: { type: String, enum: ['BEGINNER', 'INTERMEDIATE', 'ADVANCED'], default: 'BEGINNER' },
    durationMinutes: { type: Number, default: 45 },
    modulesCount: { type: Number, default: 4 },
    xpReward: { type: Number, default: 400 },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export const Course = mongoose.model('Course', courseSchema);
