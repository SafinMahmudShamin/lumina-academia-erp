import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  studentId: {
    type: String,
    unique: true,
    sparse: true,
    index: true,
  },
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true,
  },
  parentName: {
    type: String,
    required: [true, 'Parent name is required'],
    trim: true,
  },
  phone: {
    type: String,
    required: [true, 'Phone number is required'],
    index: true,
  },
  phone2: {
    type: String,
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
  },
  address: {
    type: String,
  },
  dob: {
    type: Date,
    required: [true, 'Date of birth is required'],
  },
  grade: {
    type: String,
  },
  school: {
    type: String,
  },
  ageBracket: {
    type: String,
    enum: ['Junior', 'Kids', 'Teens', 'Adults'],
    required: true,
  },
  assignedCourse: {
    type: String,
    required: true,
  },
  batchNumber: {
    type: String,
    required: true,
  },
  baseMonthlyFee: {
    type: Number,
    required: true,
    min: 0,
  },
  status: {
    type: String,
    enum: ['Active', 'Paused', 'Dropout'],
    default: 'Active',
  },
  portfolioLinks: {
    type: [String],
    default: [],
  },
  notes: {
    type: String,
  },
  academicResults: [
    {
      level: String,
      grade: String,
      score: Number,
      comment: String,
      date: { type: Date, default: Date.now }
    }
  ],
  achievements: [
    {
      title: String,
      icon: String, // Emoji or icon name
      date: { type: Date, default: Date.now },
      description: String
    }
  ]
}, {
  timestamps: true,
});

export default mongoose.models.Student || mongoose.model('Student', StudentSchema);
