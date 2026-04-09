import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";

export async function migrateCourseAbbreviations() {
  await dbConnect();
  const courses = await Course.find({ abbreviation: { $exists: false } });
  
  for (const course of courses) {
    // Generate a simple abbreviation from the name (e.g., "Web App" -> "WA")
    const abbr = course.name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase();
    
    course.abbreviation = abbr;
    await course.save();
    console.log(`Updated course ${course.name} with abbreviation: ${abbr}`);
  }
}
