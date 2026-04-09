import dbConnect from "@/lib/mongodb";
import Batch from "@/models/Batch";
import { generateBatchId } from "@/utils/batchIdGenerator";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    
    // Auto-generate batchNumber if courseId is available
    if (body.courseId && (!body.batchNumber || body.batchNumber === "")) {
      try {
        body.batchNumber = await generateBatchId(body.courseId);
      } catch (genError) {
        console.error("Batch ID Generation Error:", genError);
        // Fall back to manual or let it fail if required
      }
    }
    
    const batch = await Batch.create(body);
    
    return NextResponse.json({ 
      success: true, 
      message: "Batch created successfully",
      batch 
    }, { status: 201 });
  } catch (error) {
    console.error("Batch creation error:", error);
    if (error.code === 11000) {
      return NextResponse.json({ error: "Batch number must be unique" }, { status: 400 });
    }
    return NextResponse.json({ error: error.message || "Failed to create batch" }, { status: 500 });
  }
}

export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const courseId = searchParams.get("courseId");
    const type = searchParams.get("type");
    const availableOnly = searchParams.get("available") === "true";
    
    let query = {};
    if (courseId) query.courseId = courseId;
    if (type) query.type = type;
    if (availableOnly) query.status = "Active";

    const batches = await Batch.find(query)
      .populate("teacherId", "name email")
      .populate("courseId", "name abbreviation") // Added for better UI matching
      .sort({ createdAt: -1 });
      
    // If availableOnly, filter by capacity in JS (easier than complex aggregations for now)
    const filteredBatches = availableOnly 
      ? batches.filter(b => (b.maxCapacity - (b.students?.length || 0)) > 0)
      : batches;

    return NextResponse.json(filteredBatches, { status: 200 });
  } catch (error) {
    console.error("Batch fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
