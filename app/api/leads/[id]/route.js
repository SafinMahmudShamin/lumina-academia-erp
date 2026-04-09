import dbConnect from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { NextResponse } from "next/server";

export async function PATCH(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;
    const data = await req.json();

    const lead = await Lead.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });

    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Lead updated successfully", lead }, { status: 200 });
  } catch (error) {
    console.error("Lead update error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await dbConnect();
    const { id } = await params;

    const lead = await Lead.findByIdAndDelete(id);

    if (!lead) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Lead deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Lead delete error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
