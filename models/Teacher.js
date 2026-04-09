import mongoose from 'mongoose';

const TeacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Teacher name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Teacher phone number is required'],
    unique: true,
    index: true,
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
  },
  skills: {
    type: [String],
    default: [],
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active',
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  baseSalaryOrRate: {
    type: Number,
    default: 0,
  },
  availableSlots: [
    {
      day: {
        type: String, // e.g., "Monday"
        required: true,
      },
      startTime: {
        type: String, // e.g., "10:00"
        required: true,
      },
      endTime: {
        type: String, // e.g., "12:00"
        required: true,
      }
    }
  ],
  satisfaction: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  completion: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  totalHours: {
    type: Number,
    default: 0,
  },
  achievements: [
    {
      title: String,
      icon: String,
      desc: String,
    }
  ],
  reviews: [
    {
      studentName: String,
      comment: String,
      rating: Number,
      date: String,
    }
  ]
}, {
  timestamps: true,
});

export default mongoose.models.Teacher || mongoose.model('Teacher', TeacherSchema);
