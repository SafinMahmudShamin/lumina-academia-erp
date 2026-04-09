"use client";

import React, { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { 
  BookOpen, 
  Clock, 
  Award, 
  TrendingUp, 
  Calendar, 
  Play, 
  CheckCircle, 
  Star, 
  Target, 
  Zap,
  Activity
} from "lucide-react";

export default function StudentDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile/me");
        const json = await res.json();
        if (json.error) {
          toast.error(json.error);
        } else {
          setData(json.profile);
        }
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
        toast.error("Connection error");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-[#6C35DE]/20 border-t-[#6C35DE] rounded-full animate-spin" />
        <p className="text-sm font-semibold text-[#64748B]">Initializing Dashboard...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-[#E2E8F0] shadow-sm">
        <Activity size={48} className="mx-auto text-[#64748B] mb-4" />
        <h2 className="text-xl font-bold text-[#1E293B]">Profile Not Found</h2>
        <p className="text-[#64748B] mt-2">Please contact administration to link your account.</p>
      </div>
    );
  }

  // Real Data Mapping
  const activeCourses = [
    { 
      name: data.assignedCourse || "General Coding", 
      teacher: "PlayCode Faculty", 
      progress: 75, 
      nextLesson: "In Progress",
      nextClass: data.batchNumber ? `Batch #${data.batchNumber}` : "TBD",
      completed: data.academicResults?.length || 0,
      total: 10, // Placeholder total modules
      status: "in-progress"
    }
  ];

  const avgScore = data.academicResults?.length > 0
    ? Math.round(data.academicResults.reduce((acc, curr) => acc + (curr.score || 0), 0) / data.academicResults.length)
    : 0;

  const learningStats = [
    { label: "Total Hours", value: "48", icon: Clock, color: "from-[#3B82F6] to-[#60A5FA]" },
    { label: "Courses Active", value: "1", icon: BookOpen, color: "from-[#6C35DE] to-[#8B5CF6]" },
    { label: "Modules Done", value: `${data.academicResults?.length || 0}`, icon: Award, color: "from-[#F59E0B] to-[#FBBF24]" },
    { label: "Avg Score", value: `${avgScore}%`, icon: Star, color: "from-[#10B981] to-[#34D399]" },
  ];

  const recentActivity = data.academicResults?.map(res => ({
    lesson: res.level || "Module Result",
    course: data.assignedCourse || "Core",
    score: res.score || 0,
    date: new Date(res.date).toLocaleDateString()
  })).slice(0, 5) || [];

  const upcomingClasses = [
    { time: "9:00 AM", title: data.assignedCourse || "Core Session", teacher: "Faculty", room: "Studio A", status: "today" },
  ];

  const weeklyGoals = [
    { goal: "Solve Challenges", current: 4, target: 5, color: "from-[#6C35DE] to-[#8B5CF6]" },
    { goal: "Study Hours", current: 7, target: 10, color: "from-[#10B981] to-[#34D399]" },
  ];

  const recentAchievements = [
    { title: "Junior Coder", icon: "🚀", description: "Joined PlayCode Academy", date: "Initial" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      {/* Welcome Header - Solid Brand Color */}
      <div className="bg-[#6C35DE] rounded-2xl p-6 md:p-8 text-white shadow-sm shadow-[#6C35DE]/10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Hello, {data.name.split(' ')[0]}! 👋</h1>
            <p className="text-white/90">You're doing great! Keep up the excellent work.</p>
          </div>
          <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl">
            <Zap className="w-6 h-6 text-[#FFD700]" />
            <div>
              <p className="text-white/80 text-xs text-left">Learning Streak</p>
              <p className="font-bold text-xl uppercase tracking-tight">7 Days 🔥</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {learningStats.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 md:p-5 shadow-sm shadow-black/5 border border-[#E2E8F0]/50 hover:shadow-md hover:shadow-black/5 transition-all duration-300">
            <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-sm shadow-black/10`}>
              <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <p className="text-xs md:text-sm text-[#64748B] mb-1">{stat.label}</p>
            <p className="text-2xl md:text-3xl font-bold text-[#1E293B]">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Continue Learning */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg md:text-xl font-bold text-[#1E293B] mb-4">Continue Learning</h3>
            <div className="space-y-4">
              {activeCourses.map((course, i) => (
                <div 
                  key={i} 
                  className={`p-4 rounded-xl border transition-all ${
                    course.status === "completed"
                      ? "bg-gradient-to-r from-[#10B981]/5 to-transparent border-[#10B981]/20"
                      : "bg-[#F8FAFC] border-[#E2E8F0] hover:bg-[#F1F5F9]"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-[#1E293B]">{course.name}</h4>
                        {course.status === "completed" && (
                          <CheckCircle className="w-5 h-5 text-[#10B981]" />
                        )}
                      </div>
                      <p className="text-sm text-[#64748B]">Teacher: {course.teacher}</p>
                      {course.nextClass && (
                        <p className="text-xs text-[#6C35DE] font-semibold mt-1">
                          <Calendar className="w-3 h-3 inline mr-1" />
                          {course.nextClass}
                        </p>
                      )}
                    </div>
                    {course.status !== "completed" && (
                      <button className="flex items-center gap-2 px-4 py-2 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20">
                        <Play className="w-4 h-4" />
                        Continue
                      </button>
                    )}
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[#64748B]">{course.nextLesson}</span>
                      <span className="font-semibold text-[#1E293B]">{course.completed}/{course.total} lessons</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${
                            course.status === "completed"
                              ? "bg-gradient-to-r from-[#10B981] to-[#34D399]"
                              : "bg-gradient-to-r from-[#6C35DE] to-[#00E5FF]"
                          }`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-[#1E293B] min-w-[3rem]">{course.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg md:text-xl font-bold text-[#1E293B] mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-xl">
                  <div className="flex-1">
                    <p className="font-semibold text-[#1E293B]">{activity.lesson}</p>
                    <p className="text-sm text-[#64748B] mt-1">{activity.course} • {activity.date}</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                    <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                    <span className="font-bold text-[#1E293B]">{activity.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Classes */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg md:text-xl font-bold text-[#1E293B] mb-4">Upcoming Classes</h3>
            <div className="space-y-3">
              {upcomingClasses.map((cls, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-[#F8FAFC] rounded-xl hover:bg-[#F1F5F9] transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="text-center min-w-[60px]">
                      <p className="text-xs text-[#64748B] uppercase">
                        {cls.status === "today" ? "Today" : cls.status === "tomorrow" ? "Tomorrow" : "Apr 8"}
                      </p>
                      <p className="font-bold text-[#1E293B]">{cls.time}</p>
                    </div>
                    <div className="w-px h-12 bg-[#E2E8F0]"></div>
                    <div>
                      <p className="font-semibold text-[#1E293B]">{cls.title}</p>
                      <p className="text-sm text-[#64748B]">{cls.teacher} • {cls.room}</p>
                    </div>
                  </div>
                  {cls.status === "today" && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#6C35DE] text-white animate-pulse">
                      Soon
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Weekly Goals */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-[#6C35DE]" />
              <h3 className="text-lg font-bold text-[#1E293B]">Weekly Goals</h3>
            </div>
            <div className="space-y-4">
              {weeklyGoals.map((goal, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[#64748B]">{goal.goal}</span>
                    <span className="font-semibold text-[#1E293B]">{goal.current}/{goal.target}</span>
                  </div>
                  <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${goal.color}`}
                      style={{ width: `${(goal.current / goal.target) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1E293B]">Achievements</h3>
              <Award className="w-5 h-5 text-[#FFD700]" />
            </div>
            <div className="space-y-3">
              {data.achievements && data.achievements.length > 0 ? (
                data.achievements.slice(0, 4).map((achievement, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gradient-to-br from-[#6C35DE]/5 to-[#00E5FF]/5 rounded-xl border border-[#6C35DE]/10 hover:scale-[1.02] transition-transform cursor-pointer">
                    <div className="text-2xl">{achievement.icon || "🏆"}</div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#1E293B] uppercase">{achievement.title}</p>
                      <p className="text-[10px] text-[#64748B] mt-0.5 font-medium">{new Date(achievement.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="flex items-center gap-3 p-3 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200">
                  <div className="text-2xl">🎓</div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#1E293B] uppercase">Academy Scholar</p>
                    <p className="text-[10px] text-[#64748B] mt-0.5 font-medium">Joined {new Date(data.createdAt || Date.now()).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Trayector Progress Card */}
          <div className="bg-gradient-to-br from-[#1E293B] to-black rounded-2xl p-5 md:p-6 text-white shadow-lg shadow-black/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6C35DE] blur-[60px] opacity-20 group-hover:scale-150 transition-transform duration-1000" />
            <div className="flex items-center gap-2 mb-4 relative">
              <TrendingUp className="w-6 h-6 text-[#00E5FF]" />
              <h3 className="text-lg font-bold">Your Progress</h3>
            </div>
            <div className="space-y-4 relative">
              <div className="flex items-center justify-between">
                <span className="text-white/80">Overall Completion</span>
                <span className="font-bold text-xl">73%</span>
              </div>
              <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#6C35DE] to-[#00E5FF]" style={{ width: '73%' }} />
              </div>
              <p className="text-white/60 text-xs italic mt-4">
                🎉 You're in the top 15% of students this month!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
