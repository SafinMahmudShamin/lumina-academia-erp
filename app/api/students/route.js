import dbConnect from "@/lib/mongodb";
import Student from "@/models/Student";
import Batch from "@/models/Batch";
import { generateBatchId } from "@/utils/batchIdGenerator";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const data = await req.json();
    const { assignmentType, ...studentData } = data;

    // 1. Handle 1-to-1 Batch Creation
    if (assignmentType === "1-to-1") {
      try {
        const batchNumber = await generateBatchId(studentData.courseId || studentData.assignedCourse);
        const newBatch = await Batch.create({
          batchNumber,
          courseId: studentData.courseId || studentData.assignedCourse,
          teacherId: studentData.teacherId, // Expecting teacherId in payload
          type: "1-to-1",
          mode: studentData.mode || "Online",
          maxCapacity: 1,
          schedule: studentData.schedule || [], // Expecting schedule in payload
          status: "Active"
        });
        studentData.batchNumber = newBatch.batchNumber;
      } catch (batchErr) {
        console.error("1-to-1 Batch Creation failed:", batchErr);
        return NextResponse.json({ error: "Failed to create private 1-to-1 batch" }, { status: 500 });
      }
    }

    // 2. Generate Student ID (Format: YYM-BB-SSS)
    const { generateStudentId } = await import("@/utils/studentIdGenerator");
    const studentId = await generateStudentId(studentData.batchNumber);
    studentData.studentId = studentId;

    // 3. Create Student
    const student = await Student.create(studentData);

    // 4. Link Student to Batch
    if (student.batchNumber) {
      await Batch.findOneAndUpdate(
        { batchNumber: student.batchNumber },
        { $addToSet: { students: student._id } }
      );
    }

    return NextResponse.json({ 
      success: true,
      message: "Student profile created successfully", 
      student 
    }, { status: 201 });
  } catch (error) {
    console.error("Student creation error:", error);
    
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return NextResponse.json({ error: messages.join(", ") }, { status: 400 });
    }

    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    await dbConnect();
    
    // Fetch all students to support the search/filter command center
    const students = await Student.find({}).sort({ createdAt: -1 });

    return NextResponse.json(students, { status: 200 });
  } catch (error) {
    console.error("Student fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    await dbConnect();
    const { id, ...updateData } = await req.json();

    if (!id) {
      return NextResponse.json({ error: "Student ID is required" }, { status: 400 });
    }

    const student = await Student.findByIdAndUpdate(id, updateData, { 
      new: true, 
      runValidators: true 
    });

    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    return NextResponse.json({ 
      success: true,
      message: "Student profile updated successfully", 
      student 
    }, { status: 200 });
  } catch (error) {
    console.error("Student update error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
