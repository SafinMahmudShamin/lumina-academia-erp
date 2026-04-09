import dbConnect from "@/lib/mongodb";
import Lead from "@/models/Lead";
import { NextResponse } from "next/server";

// Helper function to calculate age and bracket
const getAgeBracket = (dob) => {
  const today = new Date();
  const birthDate = new Date(dob);
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age >= 19) return "Adults";
  if (age >= 13) return "Teens";
  if (age >= 8) return "Kids";
  if (age >= 5) return "Junior";
  return "Junior"; // Default for small children if not specified
};

export async function POST(req) {
  try {
    await dbConnect();
    const data = await req.json();

    if (!data.dob) {
      return NextResponse.json({ error: "Date of Birth is required" }, { status: 400 });
    }

    // Automatically calculate age bracket before saving
    const ageBracket = getAgeBracket(data.dob);
    
    const lead = await Lead.create({
      ...data,
      ageBracket,
    });

    return NextResponse.json({ message: "Lead created successfully", lead }, { status: 201 });
  } catch (error) {
    console.error("Lead creation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    
    // Fetch all leads sorted by newest first
    const leads = await Lead.find({}).sort({ createdAt: -1 });

    return NextResponse.json(leads, { status: 200 });
  } catch (error) {
    console.error("Lead fetch error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
