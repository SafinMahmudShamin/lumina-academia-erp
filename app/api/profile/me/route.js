import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from "@/lib/auth";
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import Teacher from '@/models/Teacher';

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const email = session.user.email.toLowerCase();
    const role = session.user.role;

    let profile = null;

    if (role === "Student") {
      profile = await Student.findOne({ email });
    } else if (role === "Teacher") {
      profile = await Teacher.findOne({ email });
    }

    if (!profile) {
      return NextResponse.json({ 
        error: "Profile not found", 
        user: session.user 
      }, { status: 404 });
    }

    return NextResponse.json({ 
      role, 
      profile 
    });

  } catch (error) {
    console.error("Profile API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
