"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  ArrowLeft, 
  Mail, 
  Phone, 
  Calendar, 
  Award, 
  Users, 
  BookOpen, 
  TrendingUp, 
  Clock, 
  Star, 
  MessageSquare,
  Edit3,
  CheckCircle2
} from "lucide-react";
import AddTeacherModal from "@/components/profiles/AddTeacherModal";
import { toast } from "react-hot-toast";
import { useSession } from "next-auth/react";

export default function TeacherProfilePage() {
  const params = useParams();
  const router = useRouter();
  const { data: session } = useSession();
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const isStudent = session?.user?.role === "Student";

  const fetchTeacher = async () => {
    try {
      const res = await fetch(`/api/teachers/${params.id}`);
      const data = await res.json();
      setTeacher(data);
    } catch (error) {
      console.error("Failed to fetch teacher:", error);
      toast.error("Could not load profile.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (params.id) fetchTeacher();
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-12 h-12 border-4 border-[#6C35DE]/20 border-t-[#6C35DE] rounded-full animate-spin" />
        <p className="font-semibold text-[#64748B]">Loading...</p>
      </div>
    );
  }

  if (!teacher) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-[#E2E8F0] shadow-sm shadow-black/5 mx-4">
        <h2 className="text-xl font-bold text-[#1E293B]">Teacher not found</h2>
        <button onClick={() => router.push("/teachers")} className="mt-4 px-6 py-2.5 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all">Return to Directory</button>
      </div>
    );
  }

  const initials = teacher?.name?.split(' ').map(n => n[0]).join('') || 'T';

  return (
    <div className="space-y-6">
      {/* Back Button - Hubohu Style */}
      <button
        onClick={() => router.push("/teachers")}
        className="flex items-center gap-2 text-[#64748B] hover:text-[#1E293B] transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="font-semibold">Back to Teachers</span>
      </button>

      {/* Profile Header - 100% Hubohu Fidelity */}
      <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 overflow-hidden">
        {/* Cover */}
        <div className="h-32 bg-gradient-to-r from-[#6C35DE]/10 via-[#8B5CF6]/5 to-[#00E5FF]/10"></div>
        
        {/* Profile Info */}
        <div className="px-6 md:px-8 pb-6 md:pb-8">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-4 md:gap-6 -mt-16 md:-mt-12">
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-white border-4 border-white shadow-lg shadow-black/10 flex items-center justify-center">
              <span className="text-4xl md:text-5xl font-bold bg-gradient-to-br from-[#6C35DE] to-[#00E5FF] bg-clip-text text-transparent">
                {initials}
              </span>
            </div>
            
            <div className="flex-1 pt-4 md:pt-0 pb-0 md:pb-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-4">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-[#1E293B]">{teacher?.name || "Teacher Profile"}</h1>
                  <div className="flex items-center gap-3 mt-1">
                    <p className="text-[#64748B]">{teacher?.specialization || "Tech Educator"}</p>
                    {!isStudent && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-[#FFD700] fill-[#FFD700]" />
                        <span className="font-semibold text-[#1E293B]">{teacher?.rating || 0}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-green-100 text-green-700 border border-green-200">
                    {teacher?.status || "Active"}
                  </span>
                  <button 
                    onClick={() => setIsEditModalOpen(true)}
                    className="px-4 md:px-6 py-2 md:py-2.5 bg-[#6C35DE] text-white rounded-xl font-semibold hover:bg-[#5D2EBE] transition-all shadow-sm shadow-[#6C35DE]/20"
                  >
                    Edit Profile
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#6C35DE]/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#6C35DE]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Email</p>
                <p className="text-sm font-semibold text-[#1E293B] truncate">{teacher?.email || "N/A"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-[#00E5FF]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Phone</p>
                <p className="text-sm font-semibold text-[#1E293B] truncate">{teacher?.phone || "N/A"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl">
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-[#10B981]" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Joined</p>
                <p className="text-sm font-semibold text-[#1E293B] truncate">{(teacher?.joinDate || teacher?.createdAt || new Date().toISOString()).split('T')[0]}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-[#F8FAFC] rounded-xl border border-[#E2E8F0]/30 shadow-sm shadow-black/5 group/fin">
              <div className="w-10 h-10 rounded-lg bg-[#6C35DE]/10 flex items-center justify-center shrink-0 group-hover/fin:bg-[#6C35DE] transition-colors">
                < Award className="w-5 h-5 text-[#6C35DE] group-hover/fin:text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-[#64748B]">Financials</p>
                <p className="text-sm font-semibold text-[#1E293B] truncate">${teacher?.baseSalaryOrRate || 0}/mo</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Total Students", value: teacher?.studentsCount || 0, icon: Users, color: "from-[#6C35DE] to-[#8B5CF6]" },
              { label: "Active Batches", value: teacher?.assignedBatches?.length || 0, icon: BookOpen, color: "from-[#3B82F6] to-[#60A5FA]" },
              { label: "Total Hours", value: teacher?.totalHours || 0, icon: Clock, color: "from-[#10B981] to-[#34D399]", hideOnStudent: true },
              { label: "Rating", value: teacher?.rating || 0, icon: Star, color: "from-[#F59E0B] to-[#FBBF24]", hideOnStudent: true },
            ].filter(stat => !stat.hideOnStudent || !isStudent).map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm shadow-black/5 border border-[#E2E8F0]/50">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 shadow-sm shadow-black/10`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <p className="text-xs text-[#64748B] mb-1">{stat.label}</p>
                <p className="text-xl md:text-2xl font-bold text-[#1E293B]">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Assigned Classes - Live Data Sync */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <h3 className="text-lg font-bold text-[#1E293B] mb-4">Assigned Batches</h3>
            <div className="space-y-4">
              {teacher?.assignedBatches && teacher.assignedBatches.length > 0 ? (
                teacher.assignedBatches.map((batch, i) => (
                  <div key={i} className="p-4 bg-[#F8FAFC] rounded-xl hover:bg-[#F1F5F9] transition-colors group/course">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 bg-[#6C35DE]/10 text-[#6C35DE] text-[10px] font-bold uppercase tracking-wider rounded-md">
                                {batch.batchNumber}
                            </span>
                            <span className="px-2 py-0.5 bg-[#00E5FF]/10 text-[#0088CC] text-[10px] font-bold uppercase tracking-wider rounded-md">
                                {batch.type}
                            </span>
                        </div>
                        <h4 className="font-semibold text-[#1E293B] group-hover/course:text-[#6C35DE] transition-colors">{batch.courseId?.name || "Technical Training"}</h4>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-sm text-[#64748B]">
                            <Users className="w-4 h-4 inline mr-1" />
                            {batch.students?.length || 0} students
                          </span>
                          <span className="text-sm text-[#64748B]">
                            <Clock className="w-4 h-4 inline mr-1" />
                            {batch.mode} {batch.roomNumber ? `(${batch.roomNumber})` : ""}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                          {batch.schedule?.map((sch, j) => (
                            <div key={j} className="text-[11px] font-bold text-[#64748B] bg-white px-2 py-1 rounded-lg border border-[#E2E8F0] shadow-sm shadow-black/5">
                                {sch.dayOfWeek}: {sch.startTime} - {sch.endTime}
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0]">
                  <p className="text-sm text-[#64748B]">No active batches assigned.</p>
                </div>
              )}
            </div>
          </div>

          {/* Student Reviews */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1E293B]">Student Reviews</h3>
              <MessageSquare className="w-5 h-5 text-[#6C35DE]" />
            </div>
            <div className="space-y-4">
              {teacher?.reviews && teacher.reviews.length > 0 ? (
                teacher.reviews.map((review, i) => (
                  <div key={i} className="p-4 bg-[#F8FAFC] rounded-xl border border-transparent hover:border-[#6C35DE]/10 transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-[#1E293B]">{review.studentName}</p>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} className={`w-4 h-4 ${j < review.rating ? "text-[#FFD700] fill-[#FFD700]" : "text-slate-200"}`} />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#64748B] mb-2 leading-relaxed">{review.comment}</p>
                    <p className="text-xs text-[#94A3B8] font-medium">{review.date}</p>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0]">
                  <p className="text-sm text-[#94A3B8] font-bold uppercase tracking-widest">No Student Reviews Yet</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Today's Schedule (Task 21 Sync) */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1E293B]">Today's Schedule</h3>
              <div className="px-2 py-1 bg-[#6C35DE]/10 rounded-lg text-[#6C35DE] text-[10px] font-bold uppercase tracking-widest">
                {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
              </div>
            </div>
            <div className="space-y-3">
              {teacher?.todaysSchedule && teacher.todaysSchedule.length > 0 ? (
                teacher.todaysSchedule.map((cls, i) => (
                  <div key={i} className={`p-4 rounded-xl transition-all border ${cls.isDone ? 'bg-emerald-50/50 border-emerald-100' : 'bg-[#F8FAFC] border-transparent hover:border-[#E2E8F0]/50'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${cls.isDone ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`}></div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${cls.isDone ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {cls.isDone ? 'Completed' : 'Scheduled'}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#64748B]">{cls.startTime} - {cls.endTime}</span>
                    </div>
                    <p className="font-bold text-[#1E293B] text-sm mb-1">{cls.course}</p>
                    <div className="flex items-center justify-between">
                        <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">#{cls.batchNumber}</p>
                        <p className="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">{cls.students} Students</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-8 text-center bg-[#F8FAFC] rounded-xl border border-dashed border-[#E2E8F0]">
                   <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                   </div>
                   <p className="text-sm font-bold text-[#1E293B]">No classes today!</p>
                   <p className="text-[10px] text-[#64748B] font-bold uppercase tracking-widest mt-1">All caught up for {new Date().toLocaleDateString('en-US', { weekday: 'long' })}</p>
                </div>
              )}
            </div>
            {teacher?.todaysSchedule?.length > 0 && (
              <button className="w-full mt-4 px-4 py-2.5 bg-white border border-[#E2E8F0] text-[#64748B] rounded-xl font-semibold hover:bg-slate-50 transition-all shadow-sm shadow-black/5 text-sm">
                View Full Log
              </button>
            )}
          </div>

          {/* Available Slots - Task 2 Sync */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1E293B]">Availability</h3>
              <Clock className="w-5 h-5 text-[#3B82F6]" />
            </div>
            {teacher?.availableSlots && teacher.availableSlots.length > 0 ? (
              <div className="space-y-2">
                {teacher.availableSlots.map((slot, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                    <span className="text-sm font-bold text-[#1E293B]">{slot.day}</span>
                    <span className="text-xs font-semibold text-blue-600 bg-white px-2 py-1 rounded-lg border border-blue-100 shadow-sm shadow-black/5 font-mono">
                      {slot.startTime} - {slot.endTime}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <p className="text-xs font-bold text-[#94A3B8] uppercase tracking-widest">No slots updated</p>
              </div>
            )}
          </div>

          {/* Performance Widget */}
          {!isStudent && (
            <div className="bg-gradient-to-br from-[#6C35DE]/10 to-[#00E5FF]/10 rounded-2xl p-5 md:p-6 border border-[#6C35DE]/20 shadow-sm shadow-black/5">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-[#6C35DE]" />
                <h3 className="text-lg font-bold text-[#1E293B]">Performance</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#64748B] mb-2">
                    <span>Satisfaction</span>
                    <span className="text-[#1E293B]">{teacher?.satisfaction || 0}%</span>
                  </div>
                  <div className="h-2 bg-white/50 rounded-full overflow-hidden border border-white/20">
                    <div className="h-full bg-gradient-to-r from-[#6C35DE] to-[#00E5FF]" style={{ width: `${teacher?.satisfaction || 0}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#64748B] mb-2">
                    <span>Completion</span>
                    <span className="text-[#1E293B]">{teacher?.completion || 0}%</span>
                  </div>
                  <div className="h-2 bg-white/50 rounded-full overflow-hidden border border-white/20">
                    <div className="h-full bg-gradient-to-r from-[#10B981] to-[#34D399]" style={{ width: `${teacher?.completion || 0}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Achievements */}
          <div className="bg-white rounded-2xl shadow-sm shadow-black/5 border border-[#E2E8F0]/50 p-5 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#1E293B]">Achievements</h3>
              <Award className="w-5 h-5 text-[#FFD700]" />
            </div>
            <div className="space-y-3">
              {teacher?.achievements && teacher.achievements.length > 0 ? (
                teacher.achievements.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-transparent hover:border-[#6C35DE]/10 transition-all">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                      <p className="text-[10px] text-[#64748B] font-bold uppercase tracking-widest">{item.desc}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">No achievements unlocked</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <AddTeacherModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
        onSuccess={fetchTeacher}
        initialData={teacher}
        teacherId={params.id}
      />
    </div>
  );
}
