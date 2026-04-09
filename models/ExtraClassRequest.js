import mongoose from 'mongoose';

const ExtraClassRequestSchema = new mongoose.Schema({
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Teacher ID is required'],
  },
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Batch',
    required: [true, 'Batch ID is required'],
  },
  requestedDate: {
    type: Date,
    required: [true, 'Requested date is required'],
  },
  reason: {
    type: String,
    required: [true, 'Reason is required'],
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved Paid', 'Approved Unpaid', 'Rejected'],
    default: 'Pending',
  }
}, {
  timestamps: true,
});

export default mongoose.models.ExtraClassRequest || mongoose.model('ExtraClassRequest', ExtraClassRequestSchema);
