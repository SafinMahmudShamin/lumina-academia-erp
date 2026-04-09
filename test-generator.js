import dbConnect from "./lib/mongodb.js";
import Course from "./models/Course.js";
import Batch from "./models/Batch.js";
import { generateBatchId } from "./utils/batchIdGenerator.js";
import mongoose from "mongoose";

async function test() {
  try {
    await dbConnect();
    console.log("Connected to MongoDB");

    // 1. Create a test course
    const testCourseAbbr = "TEST-" + Math.floor(Math.random() * 1000);
    const course = await Course.create({
      name: "Test Course " + testCourseAbbr,
      abbreviation: testCourseAbbr,
      ageBracket: "Kids",
      defaultFee: 5000,
    });
    console.log("Created test course:", course.name, "with abbreviation:", course.abbreviation);

    // 2. Generate first batch ID
    const batchId1 = await generateBatchId(course._id);
    console.log("Generated Batch ID 1:", batchId1);

    // 3. Create first batch
    const teacherId = new mongoose.Types.ObjectId(); // Dummy teacher
    await Batch.create({
      batchNumber: batchId1,
      courseId: course._id,
      teacherId,
      mode: "Online",
      schedule: [{ dayOfWeek: "Monday", startTime: "10:00", endTime: "11:00" }]
    });
    console.log("Created batch 1");

    // 4. Generate second batch ID
    const batchId2 = await generateBatchId(course._id);
    console.log("Generated Batch ID 2:", batchId2);

    // Verify increment
    if (batchId2.endsWith("-02")) {
      console.log("SUCCESS: Batch ID incremented correctly.");
    } else {
      console.log("FAILURE: Batch ID did not increment correctly. Got:", batchId2);
    }

    // Cleanup
    await Batch.deleteMany({ courseId: course._id });
    await Course.findByIdAndDelete(course._id);
    console.log("Cleanup complete");

    process.exit(0);
  } catch (error) {
    console.error("Test failed:", error);
    process.exit(1);
  }
}

test();
