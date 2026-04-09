import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Student from '@/models/Student';
import Lead from '@/models/Lead';
import Invoice from '@/models/Invoice';
import Batch from '@/models/Batch';
import Course from '@/models/Course'; // Ensure Course model is imported for population

export async function GET() {
  await dbConnect();

  try {
    const now = new Date();
    const startOfCurrentMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

    // 1. Students Stats
    const totalStudents = await Student.countDocuments({ status: 'Active' });
    const lastMonthStudents = await Student.countDocuments({ 
      status: 'Active',
      createdAt: { $lt: startOfCurrentMonth } 
    });
    const studentsIncrease = lastMonthStudents === 0 ? 0 : ((totalStudents - lastMonthStudents) / lastMonthStudents) * 100;

    // 2. Leads Stats
    const totalLeads = await Lead.countDocuments({ status: { $ne: 'Converted' } });
    const allTimeLeads = await Lead.countDocuments({});
    const convertedLeads = await Lead.countDocuments({ status: 'Converted' });
    const conversionRate = allTimeLeads === 0 ? 0 : (convertedLeads / allTimeLeads) * 100;

    const lastMonthLeads = await Lead.countDocuments({ 
      status: { $ne: 'Converted' },
      createdAt: { $lt: startOfCurrentMonth } 
    });
    const leadsIncrease = lastMonthLeads === 0 ? 0 : ((totalLeads - lastMonthLeads) / lastMonthLeads) * 100;

    // 2.1 Lead Source Distribution
    const leadsBySource = await Lead.aggregate([
      { $group: { _id: "$source", count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // 3. Revenue Stats (Paid Invoices) - Task 23 Sync ৳
    const currentMonthRevenue = await Invoice.aggregate([
      { $match: { status: 'Paid', updatedAt: { $gte: startOfCurrentMonth } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    const lastMonthRevenue = await Invoice.aggregate([
      { $match: { status: 'Paid', updatedAt: { $gte: startOfLastMonth, $lt: startOfCurrentMonth } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    const currentRevenueVal = currentMonthRevenue[0]?.total || 0;
    const lastRevenueVal = lastMonthRevenue[0]?.total || 0;
    const revenueIncrease = lastRevenueVal === 0 ? 0 : ((currentRevenueVal - lastRevenueVal) / lastRevenueVal) * 100;

    // 4. Recent Activity (Leads)
    const recentLeads = await Lead.find().sort({ createdAt: -1 }).limit(5);

    // 6. Ongoing Classes (Real populated batches)
    const activeBatches = await Batch.find({ status: 'Active' })
      .populate('courseId', 'name abbreviation')
      .sort({ createdAt: -1 })
      .limit(4);

    const formatSchedule = (scheduleArray) => {
        if (!scheduleArray || scheduleArray.length === 0) return "TBD";
        return scheduleArray.map(s => `${s.dayOfWeek.slice(0, 3)} ${s.startTime}`).join(', ');
    };

    const upcomingClasses = activeBatches.map(b => ({
      title: b.courseId?.name || "Academic Batch",
      time: formatSchedule(b.schedule),
      students: b.students?.length || 0
    }));

    return NextResponse.json({
      metrics: [
        { 
          label: "Total Students", 
          value: totalStudents.toLocaleString(), 
          change: `${studentsIncrease >= 0 ? '+' : ''}${studentsIncrease.toFixed(1)}%`, 
          icon: "GraduationCap", 
          color: "from-[#6C35DE] to-[#8B5CF6]" 
        },
        { 
          label: "Active Leads", 
          value: totalLeads.toLocaleString(), 
          change: `${leadsIncrease >= 0 ? '+' : ''}${leadsIncrease.toFixed(1)}%`, 
          icon: "Users", 
          color: "from-[#3B82F6] to-[#60A5FA]" 
        },
        { 
          label: "Conversion Rate", 
          value: `${conversionRate.toFixed(1)}%`, 
          change: "Global", 
          icon: "TrendingUp", 
          color: "from-[#F59E0B] to-[#FBBF24]" 
        },
        { 
          label: "Revenue (MTD)", 
          value: `৳${(currentRevenueVal / 1000).toFixed(1)}K`, 
          change: `${revenueIncrease >= 0 ? '+' : ''}${revenueIncrease.toFixed(1)}%`, 
          icon: "DollarSign", 
          color: "from-[#10B981] to-[#34D399]" 
        },
      ],
      leadsBySource: leadsBySource.map(s => ({
        source: s._id || "Direct",
        count: s.count
      })),
      recentLeads,
      upcomingClasses,
      lastUpdated: new Date().toISOString()
    });
  } catch (error) {
    console.error("Dashboard Stats Error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
