import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Invoice from "@/models/Invoice";
import Student from "@/models/Student";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const invoice = await Invoice.findById(id).populate("studentId");
    
    if (!invoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }
    
    return NextResponse.json(invoice);
  } catch (error) {
    console.error("GET Invoice Error:", error);
    return NextResponse.json({ error: "Failed to fetch invoice" }, { status: 500 });
  }
}

export async function PATCH(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const session = await getServerSession(authOptions);
    const body = await req.json();
    
    // Standardize fields: map discountAmount back to scholarshipOrDiscount
    const updateData = { ...body };
    if (updateData.discountAmount !== undefined) {
      updateData.scholarshipOrDiscount = Number(updateData.discountAmount) || 0;
      delete updateData.discountAmount;
    }

    // Set updater
    if (session?.user?.id) {
      updateData.updatedBy = session.user.id;
    }
    
    const updatedInvoice = await Invoice.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    ).populate("studentId").populate("createdBy", "name").populate("updatedBy", "name");
    
    if (!updatedInvoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }
    
    return NextResponse.json(updatedInvoice);
  } catch (error) {
    console.error("PATCH Invoice Error:", error);
    return NextResponse.json({ error: "Failed to update invoice" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    await connectDB();
    const { id } = await params;
    const deletedInvoice = await Invoice.findByIdAndDelete(id);
    
    if (!deletedInvoice) {
      return NextResponse.json({ error: "Invoice not found" }, { status: 404 });
    }
    
    return NextResponse.json({ message: "Invoice deleted successfully" });
  } catch (error) {
    console.error("DELETE Invoice Error:", error);
    return NextResponse.json({ error: "Failed to delete invoice" }, { status: 500 });
  }
}
