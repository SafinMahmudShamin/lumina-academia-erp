import dbConnect from "@/lib/mongodb";
import Teacher from "@/models/Teacher";
import Batch from "@/models/Batch";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const data = await req.json();

    const teacher = await Teacher.create({
      ...data,
      status: data.status || "Active",
    });

    return NextResponse.json({ 
      success: true,
      message: "Teacher profile created successfully", 
      teacher 
    }, { status: 201 });
  } catch (error) {
    console.error("Teacher creation error:", error);

    if (error.code === 11000) {
      return NextResponse.json({ error: "Teacher with this phone number already exists" }, { status: 400 });
    }

    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      return NextResponse.json({ error: messages.join(", ") }, { status: 400 });
    }

    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    
    // Fetch all teachers sorted by name (asc)
    const rawTeachers = await Teacher.find({}).sort({ name: 1 });

    // Calculate ratings and active batch counts for each teacher
    const teachers = await Promise.all(rawTeachers.map(async (teacher) => {
      const obj = teacher.toObject();
      
      // Calculate rating from reviews
      if (obj.reviews && obj.reviews.length > 0) {
        const totalRating = obj.reviews.reduce((sum, rev) => sum + (rev.rating || 0), 0);
        obj.rating = Math.round((totalRating / obj.reviews.length) * 10) / 10;
        obj.satisfaction = Math.min(100, Math.round(obj.rating * 20)); 
      } else {
        obj.rating = 5.0;
        obj.satisfaction = 100;
      }

      // Count running batches
      obj.activeBatchesCount = await Batch.countDocuments({ 
        teacherId: teacher._id, 
        status: 'Active' 
      });

      return obj;
    }));

    return NextResponse.json(teachers, { status: 200 });
  } catch (error) {
    console.error("Teacher fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

