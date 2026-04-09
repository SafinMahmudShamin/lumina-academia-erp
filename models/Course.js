import mongoose from "mongoose";

const CourseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
    },
    abbreviation: {
      type: String,
      required: [true, "Course abbreviation is required"],
      trim: true,
      uppercase: true,
      unique: true,
    },
    ageBracket: {
      type: String,
      enum: ["Junior", "Kids", "Teens", "Adults"],
      required: [true, "Age bracket is required"],
    },
    description: {
      type: String,
    },
    defaultFee: {
      type: Number,
      min: 0,
    },
    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Course || mongoose.model("Course", CourseSchema);
