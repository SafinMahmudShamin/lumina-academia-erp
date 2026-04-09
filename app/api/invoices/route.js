import dbConnect from "@/lib/mongodb";
import Invoice from "@/models/Invoice";
import Student from "@/models/Student";
import User from "@/models/User";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function POST(req) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    const { 
      studentId, 
      month, 
      hasAdmissionFee, 
      discountAmount,
      status,
      paymentMethod,
      transactionId,
      receiptUrl
    } = await req.json();

    // 1. Fetch Student's baseMonthlyFee
    const student = await Student.findById(studentId);
    if (!student) {
      return NextResponse.json({ error: "Student not found" }, { status: 404 });
    }

    const baseFee = student.baseMonthlyFee;
    const admissionFee = 1000; // Standard Admission Fee in TK

    // 2. Create lineItems dynamically
    const lineItems = [
      { description: "Monthly Tuition Fee", amount: baseFee }
    ];

    if (hasAdmissionFee) {
      lineItems.push({ description: "Admission Fee", amount: admissionFee });
    }

    // 3. Calculate totalAmount
    const subtotal = lineItems.reduce((acc, item) => acc + item.amount, 0);
    const totalAmount = Math.max(0, subtotal - (Number(discountAmount) || 0));

    // 4. Auto-generate a unique invoiceNumber (Format: PCA-2026-04-0001)
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = (now.getMonth() + 1).toString().padStart(2, "0");
    const startOfYear = new Date(currentYear, 0, 1);
    const endOfYear = new Date(currentYear, 11, 31, 23, 59, 59);

    const invoiceCount = await Invoice.countDocuments({
      createdAt: { $gte: startOfYear, $lte: endOfYear }
    });

    const sequence = (invoiceCount + 1).toString().padStart(4, "0");
    const invoiceNumber = `PCA-${currentYear}-${currentMonth}-${sequence}`;

    // 5. Save to DB
    const invoice = await Invoice.create({
      studentId,
      invoiceNumber,
      month,
      lineItems,
      scholarshipOrDiscount: Number(discountAmount) || 0,
      totalAmount,
      status: status || "Unpaid",
      paymentMethod,
      transactionId,
      receiptUrl,
      createdBy: session?.user?.id || null,
    });

    return NextResponse.json({ 
      success: true,
      message: "Invoice generated successfully", 
      invoice 
    }, { status: 201 });

  } catch (error) {
    console.error("Invoice generation error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();

    // Fetch all invoices, populate student details, sort by newest
    const invoices = await Invoice.find({})
      .populate("studentId", "name batchNumber parentName phone")
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    return NextResponse.json(invoices, { status: 200 });
  } catch (error) {
    console.error("Invoice fetch error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
