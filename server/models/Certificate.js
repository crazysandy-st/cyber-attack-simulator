import mongoose from 'mongoose';

const certificateSchema = new mongoose.Schema(
  {
    verificationId: { type: String, required: true, unique: true },
    userName: { type: String, required: true },
    courseTitle: { type: String, required: true },
    issueDate: { type: String, required: true }
  },
  { timestamps: true }
);

export const Certificate = mongoose.model('Certificate', certificateSchema);
