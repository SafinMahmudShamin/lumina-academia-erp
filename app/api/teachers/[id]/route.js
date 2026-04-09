import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Teacher from "@/models/Teacher";
import Batch from "@/models/Batch";
import Course from "@/models/Course";
import ClassLog from "@/models/ClassLog";
import User from "@/models/User";
import mongoose from "mongoose";

export async function GET(req, { params }) {
  try {
    await connectDB();
    const teacher = await Teacher.findById(params.id);
    
    if (!teacher) {
      return NextResponse.json({ error: "Teacher not found" }, { status: 404 });
    }

    // Find linked User account to fetch ClassLogs (Staff usually have a User account for logging)
    const linkedUser = await User.findOne({ email: teacher.email });

    // Phase 2: Relational Data Sync - Fetch Assigned Batches
    const batches = await Batch.find({ teacherId: params.id })
      .populate('courseId', 'name abbreviation')
      .sort({ createdAt: -1 });

    // Phase 3: Today's Schedule & Completion Tracking (Task 21)
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = new Array(0).fill(0).map(() => new Date()); // Mocking current time for log lookup
    const now = new Date();
    const currentDay = days[now.getDay()];
    
    // Start and end of today for ClassLog lookup
    const startOfDay = new Date(now.setHours(0, 0, 0, 0));
    const endOfDay = new Date(now.setHours(23, 59, 59, 999));

    // Fetch ClassLogs for today by this teacher (using linked User ID)
    let logsToday = [];
    if (linkedUser) {
        logsToday = await ClassLog.find({
            teacherId: linkedUser._id,
            date: { $gte: startOfDay, $lte: endOfDay }
        }).lean();
    }

    const todaysSchedule = [];
    batches.forEach(batch => {
        (batch.schedule || []).forEach(slot => {
            if (slot.dayOfWeek === currentDay) {
                // Check if a log exists for this batch today
                const isDone = logsToday.some(log => log.batchId.toString() === batch._id.toString());
                todaysSchedule.push({
                    batchId: batch._id,
                    batchNumber: batch.batchNumber,
                    course: batch.courseId?.name || "Technical Training",
                    startTime: slot.startTime,
                    endTime: slot.endTime,
                    type: batch.type,
                    isDone: isDone,
                    students: batch.students?.length || 0
                });
            }
        });
    });

    // Sort today's schedule by start time
    todaysSchedule.sort((a, b) => a.startTime.localeCompare(b.startTime));

    // Calculate Unique Student Count
    const uniqueStudents = new Set();
    batches.forEach(batch => {
      if (batch.students) {
        batch.students.forEach(studentId => uniqueStudents.add(studentId.toString()));
      }
    });

    // --- Auto-Calculation Logic ---
    
    // 1. Satisfaction (%) & Rating - Dynamic from reviews
    let satisfaction = 0;
    let rating = 5.0; // Default to 5.0 as per user requirement
    if (teacher.reviews?.length > 0) {
        const totalRating = teacher.reviews.reduce((sum, rev) => sum + (rev.rating || 0), 0);
        rating = Math.round((totalRating / teacher.reviews.length) * 10) / 10;
        satisfaction = Math.round(rating * 20); // 1-5 scale to %
    } else {
        satisfaction = 100; // 5.0 rating = 100% satisfaction
    }

    // 2. Total Hours - Sum of durations from all ClassLogs
    let totalTeachingHours = 0;
    let totalLogsCount = 0;
    
    if (linkedUser) {
        // Fetch all logs to calculate total hours
        const allLogs = await ClassLog.find({ teacherId: linkedUser._id }).populate('batchId');
        totalLogsCount = allLogs.length;

        allLogs.forEach(log => {
            if (log.batchId && log.batchId.schedule) {
                const slot = log.batchId.schedule[0];
                if (slot && slot.startTime && slot.endTime) {
                    const start = new Date(`1970-01-01T${slot.startTime}:00`);
                    const end = new Date(`1970-01-01T${slot.endTime}:00`);
                    const durationHours = (end - start) / (1000 * 60 * 60);
                    totalTeachingHours += durationHours > 0 ? durationHours : 1.5;
                } else {
                    totalTeachingHours += 1.5; // Default fallback
                }
            } else {
                totalTeachingHours += 1.5;
            }
        });
    }

    // 3. Completion (%)
    let completion = teacher.completion || 0;
    if (totalLogsCount > 0) {
        completion = Math.min(100, Math.round((totalLogsCount / (batches.length * 12 || 1)) * 100)); 
    }

    const responseData = {
      ...teacher.toObject(),
      assignedBatches: batches,
      studentsCount: uniqueStudents.size,
      todaysSchedule: todaysSchedule,
      satisfaction: satisfaction,
      rating: rating,
      totalHours: Math.round(totalTeachingHours * 10) / 10,
      completion: completion
    };
    
    return NextResponse.json(responseData);
  } catch (error) {
    console.error("Teacher API Error:", error);
    return NextResponse.json({ error: "Failed to fetch teacher" }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const data = await req.json();
    const id = params.id;
    
    console.log("Updating teacher with ID:", id);
    
    // Clean up data to remove immutable or calculated fields that shouldn't be updated directly
    const { 
      _id, createdAt, updatedAt, __v, 
      assignedBatches, studentsCount, todaysSchedule, 
      satisfaction: _sat, rating: _rat, totalHours: _th, completion: _comp,
      availableSlots,
      ...updateData 
    } = data;

    // Special handling for availableSlots to ensure it's saved as an array
    if (availableSlots) {
      updateData.availableSlots = Array.isArray(availableSlots) ? availableSlots : [availableSlots];
    }

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );
    
    if (!updatedTeacher) {
      console.error(`Teacher not found with ID: ${id}`);
      return NextResponse.json({ error: `Teacher profile with ID ${id} not found` }, { status: 404 });
    }

    return NextResponse.json(updatedTeacher);
  } catch (error) {
    console.error("Teacher Update Error:", error);
    return NextResponse.json({ error: error.message || "Failed to update teacher" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    await Teacher.findByIdAndDelete(params.id);
    return NextResponse.json({ message: "Teacher deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete teacher" }, { status: 500 });
  }
}
