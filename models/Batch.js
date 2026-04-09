import mongoose from 'mongoose';

const BatchSchema = new mongoose.Schema({
  batchNumber: {
    type: String,
    required: [true, 'Batch number is required'],
    unique: true,
    trim: true,
    uppercase: true,
  },
  type: {
    type: String,
    enum: ['Group', '1-to-1', 'Demo'],
    default: 'Group',
  },
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: [true, 'Course ID is required'],
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Teacher',
    required: false,
  },
  students: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
  }],
  mode: {
    type: String,
    enum: ['Online', 'Offline'],
    required: [true, 'Mode is required'],
  },
  roomNumber: {
    type: String,
    trim: true,
  },
  maxCapacity: {
    type: Number,
    default: 5,
  },
  schedule: [
    {
      dayOfWeek: {
        type: String,
        required: false,
      },
      startTime: {
        type: String,
        required: false,
      },
      endTime: {
        type: String,
        required: false,
      }
    }
  ],
  status: {
    type: String,
    enum: ['Active', 'Completed', 'Pending Assignment'],
    default: 'Pending Assignment',
  }
}, {
  timestamps: true,
});

export default mongoose.models.Batch || mongoose.model('Batch', BatchSchema);
