import dbConnect from "@/lib/mongodb";
import ClassLog from "@/models/ClassLog";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    
    // Strict Time Validation: Only allow "Today"
    const providedDate = new Date(body.date);
    const today = new Date();
    
    const isSameDay = 
      providedDate.getFullYear() === today.getFullYear() &&
      providedDate.getMonth() === today.getMonth() &&
      providedDate.getDate() === today.getDate();
      
    if (!isSameDay) {
      return NextResponse.json({ 
        error: "Class logs can only be submitted on the scheduled day." 
      }, { status: 403 });
    }
    
    const classLog = await ClassLog.create(body);
    
    return NextResponse.json({ 
      success: true, 
      message: "Class log submitted successfully",
      classLog 
    }, { status: 201 });
  } catch (error) {
    console.error("Class Log error:", error);
    return NextResponse.json({ error: error.message || "Failed to submit log" }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const batchId = searchParams.get("batchId");
    
    const query = batchId ? { batchId } : {};
    
    const logs = await ClassLog.find(query)
      .populate("batchId", "batchNumber")
      .populate("teacherId", "name")
      .sort({ date: -1 });
      
    return NextResponse.json(logs, { status: 200 });
  } catch (error) {
    console.error("Class Log fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
