import mongoose from 'mongoose';

const eventLogSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    severity: { type: String, enum: ['low', 'medium', 'high', 'critical'], default: 'low' },
    sourceIp: { type: String, default: '192.168.1.1' },
    target: { type: String, required: true },
    status: { type: String, default: 'BLOCKED' }
  },
  { timestamps: true }
);

export const EventLog = mongoose.model('EventLog', eventLogSchema);
