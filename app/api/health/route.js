import dbConnect from "@/lib/mongodb";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Attempt database connection
    await dbConnect();
    
    return NextResponse.json(
      { status: "Database Connected Successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Database connection error:", error);
    return NextResponse.json(
      { status: "Database Connection Failed", error: error.message },
      { status: 500 }
    );
  }
}
