import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    parentName: {
      type: String,
      required: [true, "Parent name is required"],
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
    },
    dob: {
      type: Date,
      required: [true, "Date of birth is required"],
    },
    ageBracket: {
      type: String,
      enum: ["Junior", "Kids", "Teens", "Adults"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      index: true,
    },
    phone2: {
      type: String,
    },
    email: {
      type: String,
      lowercase: true,
    },
    address: {
      type: String,
    },
    grade: {
      type: String,
    },
    school: {
      type: String,
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Demo Booked", "Converted", "Lost"],
      default: "New",
    },
    source: {
      type: String,
    },
    notes: {
      type: String,
    },
    nextContactDate: {
      type: Date,
    },
    assignedCourse: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Lead || mongoose.model("Lead", LeadSchema);
