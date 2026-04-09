import Batch from "@/models/Batch";
import Course from "@/models/Course";
import dbConnect from "@/lib/mongodb";

/**
 * Generates a Batch ID in the format: PCAST-[YEAR]-[COURSE-ABBREVIATION]-[SERIAL]
 * @param {string} courseId - The ObjectId of the course
 * @returns {Promise<string>} - The generated Batch ID
 */
export async function generateBatchId(courseId) {
  await dbConnect();

  // 1. Get Course Abbreviation
  const course = await Course.findById(courseId);
  if (!course) {
    throw new Error("Course not found");
  }
  
  if (!course.abbreviation) {
    throw new Error("Course abbreviation is missing. Please update the course configuration.");
  }

  const abbreviation = course.abbreviation.toUpperCase();
  const currentYear = new Date().getFullYear();

  // 2. Count existing batches for this course in the current year
  // We use the 'createdAt' field to determine the year of the batch
  const startOfYear = new Date(currentYear, 0, 1);
  const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59);

  const batchCount = await Batch.countDocuments({
    courseId,
    createdAt: {
      $gte: startOfYear,
      $lte: endOfYear
    }
  });

  // 3. Increment and pad serial
  const serial = (batchCount + 1).toString().padStart(2, '0');

  // 4. Construct ID: PCAST-[YEAR]-[ABBREVIATION]-[SERIAL]
  const batchId = `PCAST-${currentYear}-${abbreviation}-${serial}`;

  return batchId;
}
