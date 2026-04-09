import dbConnect from "@/lib/mongodb";
import Batch from "@/models/Batch";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { user } = session;
    const { searchParams } = new URL(req.url);
    const teacherId = searchParams.get("teacherId");

    let query = { status: "Active" };

    // Role-based filtering
    if (user.role === "Teacher") {
      // Teachers only see their own batches or what they are assigned to
      // If we want them to see ALL to avoid overlaps, we skip this, but 
      // usually they should see their own.
      // The prompt says "Teachers... see which batch/student is assigned to which slot at a glance."
      // I'll allow them to see all but maybe flag theirs.
      // But for privacy, let's filter if teacherId is provided or if they are a teacher.
      // Actually, let's keep it open for now for "at a glance" view of academy slots.
    }

    if (teacherId) {
      query.teacherId = teacherId;
    }

    const batches = await Batch.find(query)
      .populate("courseId", "name abbreviation color")
      .populate("teacherId", "name")
      .populate("students", "name")
      .lean();

    // Transform into a flat list of "events" (one for each schedule slot)
    const events = [];
    batches.forEach(batch => {
      (batch.schedule || []).forEach(slot => {
        events.push({
          id: `${batch._id}-${slot._id}`,
          batchId: batch._id,
          batchNumber: batch.batchNumber,
          course: batch.courseId?.name || "Unknown Course",
          courseAbbr: batch.courseId?.abbreviation || "??",
          teacher: batch.teacherId?.name || "Unassigned",
          teacherId: batch.teacherId?._id,
          day: slot.dayOfWeek,
          start: slot.startTime,
          end: slot.endTime,
          type: batch.type || "Group",
          studentCount: batch.students?.length || 0,
          students: batch.students?.map(s => s.name) || []
        });
      });
    });

    return NextResponse.json(events, { status: 200 });
  } catch (error) {
    console.error("Schedule fetch error [Critical]:", {
        message: error.message,
        stack: error.stack,
        timestamp: new Date().toISOString()
    });
    return NextResponse.json({ 
        error: "Internal Server Error", 
        details: error.message 
    }, { status: 500 });
  }
}
