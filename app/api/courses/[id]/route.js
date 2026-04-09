import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import { NextResponse } from "next/server";

export async function PATCH(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const data = await req.json();
    const course = await Course.findByIdAndUpdate(id, data, { new: true });
    if (!course) return NextResponse.json({ error: "Course not found" }, { status: 404 });
    return NextResponse.json({ message: "Course updated successfully", course }, { status: 200 });
  } catch (error) {
    console.error("Course update error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const course = await Course.findByIdAndDelete(id);
    if (!course) return NextResponse.json({ error: "Course not found" }, { status: 404 });
    return NextResponse.json({ message: "Course deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Course delete error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
