import mongoose from 'mongoose';

const ClassLogSchema = new mongoose.Schema({
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Batch',
    required: [true, 'Batch ID is required'],
  },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Teacher ID is required'],
  },
  date: {
    type: Date,
    required: [true, 'Class date is required'],
    default: Date.now,
  },
  topicTaught: {
    type: String,
    required: [true, 'Topic taught is required'],
  },
  youtubeLink: {
    type: String,
    trim: true,
  },
  attendance: [
    {
      studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true,
      },
      isPresent: {
        type: Boolean,
        default: false,
      }
    }
  ]
}, {
  timestamps: true,
});

export default mongoose.models.ClassLog || mongoose.model('ClassLog', ClassLogSchema);
