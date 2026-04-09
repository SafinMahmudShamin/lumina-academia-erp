import dbConnect from "@/lib/mongodb";
import ExtraClassRequest from "@/models/ExtraClassRequest";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    
    const request = await ExtraClassRequest.create(body);
    
    return NextResponse.json({ 
      success: true, 
      message: "Extra class requested successfully",
      request 
    }, { status: 201 });
  } catch (error) {
    console.error("Extra class request error:", error);
    return NextResponse.json({ error: error.message || "Failed to request extra class" }, { status: 500 });
  }
}

export async function PATCH(req) {
  try {
    await dbConnect();
    const { id, status } = await req.json();
    
    if (!id || !status) {
      return NextResponse.json({ error: "Missing required fields (id, status)" }, { status: 400 });
    }
    
    const validStatuses = ['Pending', 'Approved Paid', 'Approved Unpaid', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }
    
    const request = await ExtraClassRequest.findByIdAndUpdate(
      id, 
      { status }, 
      { new: true }
    ).populate("teacherId", "name").populate("batchId", "batchNumber");
    
    if (!request) {
      return NextResponse.json({ error: "Request not found" }, { status: 404 });
    }
    
    return NextResponse.json({ 
      success: true, 
      message: `Status updated to ${status}`,
      request 
    }, { status: 200 });
  } catch (error) {
    console.error("Extra class patch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const requests = await ExtraClassRequest.find({})
      .populate("teacherId", "name email")
      .populate("batchId", "batchNumber mode")
      .sort({ createdAt: -1 });
      
    return NextResponse.json(requests, { status: 200 });
  } catch (error) {
    console.error("Extra Class fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
