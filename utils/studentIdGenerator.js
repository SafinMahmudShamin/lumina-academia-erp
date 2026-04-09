import Student from "@/models/Student";
import dbConnect from "@/lib/mongodb";

/**
 * Generates a Student ID in the format: YYM-BB-SSS
 * Example: 26401001 (Year 26, Month 4, Batch 01, Serial 001)
 * @param {string} batchNumber - The batch ID (e.g., PCAST-2026-JS-01)
 * @param {Date} [referenceDate=new Date()] - Optional date for historical migration
 * @returns {Promise<string>} - The generated Student ID
 */
export async function generateStudentId(batchNumber, referenceDate = new Date()) {
  await dbConnect();

  // 1. Get YY and M from referenceDate
  const yy = referenceDate.getFullYear().toString().slice(-2);
  const m = (referenceDate.getMonth() + 1).toString(); // 1-12

  // 2. Extract BB from batchNumber (e.g., PCAST-2026-JS-01 -> 01)
  // We assume the batch number ends with the serial -BB
  const batchParts = batchNumber.split('-');
  const bb = batchParts[batchParts.length - 1].padStart(2, '0');

  // 3. Count existing students in THIS batch to get SSS
  const studentCount = await Student.countDocuments({ batchNumber });
  const sss = (studentCount + 1).toString().padStart(3, '0');

  // 4. Construct ID: YYM-BB-SSS (without dashes as per user example 26401001)
  const studentId = `${yy}${m}${bb}${sss}`;

  return studentId;
}
