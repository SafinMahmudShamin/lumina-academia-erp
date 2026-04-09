import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Student from '@/models/Student';
import Batch from '@/models/Batch';
import ClassLog from '@/models/ClassLog';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    await connectDB();
    const student = await Student.findById(id);
    
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    
    // Phase 22: Analytics Aggregation (Attendance & Hours)
    // 1. Find the batch(es) this student is in
    const batch = await Batch.findOne({ students: id });
    
    let analytics = {
        attendanceRate: 0,
        totalHours: 0,
        completedSessions: 0,
        totalSessions: 0
    };

    if (batch) {
        // 2. Fetch all ClassLogs for this batch
        const logs = await ClassLog.find({ batchId: batch._id }).lean();
        
        if (logs.length > 0) {
            const studentPresence = logs.filter(log => 
                log.attendance?.some(a => a.studentId.toString() === id && a.isPresent)
            );
            
            analytics.totalSessions = logs.length;
            analytics.completedSessions = studentPresence.length;
            analytics.attendanceRate = Math.round((studentPresence.length / logs.length) * 100);
            analytics.totalHours = studentPresence.length * 1.5; // Assuming 1.5h per session
        }
    }

    return NextResponse.json({
        ...student.toObject(),
        analytics
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    await connectDB();
    const body = await request.json();
    
    const student = await Student.findByIdAndUpdate(id, body, { new: true });
    
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }
    
    return NextResponse.json(student);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
